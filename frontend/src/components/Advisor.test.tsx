import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../services/api';
import { useCardStore } from '../store/cardStore';
import type { Card } from '../types';
import Advisor from './Advisor';

const CARD: Card = {
  closingDay: 3,
  dueDay: 10,
  nextDueDate: '2027-01-10',
  daysToDue: 12,
  bestPurchaseDate: '2027-01-04',
  daysToBestPurchase: 6,
  bestPurchaseDueDate: '2027-02-10',
  closesToday: false,
};

function open(card: Card | null) {
  useCardStore.setState({ card, status: 'ready' });
  render(
    <MemoryRouter>
      <Advisor />
    </MemoryRouter>
  );
}
const balloon = () => screen.getByRole('button', { name: /cartão e recomendações$/ });
const isOpen = () => balloon().getAttribute('aria-expanded') === 'true';

beforeEach(() => {
  sessionStorage.clear();
  // jsdom has no matchMedia: answers as a browser with reduced motion
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addListener: vi.fn(),
    removeListener: vi.fn(),
  }));
});
afterEach(() => {
  cleanup();
  useCardStore.getState().reset();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('Advisor', () => {
  it('opens by itself once per session and accepts "Agora não"', () => {
    open(null);
    expect(isOpen()).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Agora não' }));
    expect(isOpen()).toBe(false);

    cleanup();
    open(null);
    expect(isOpen()).toBe(false);
  });

  it('saves only the two days and then shows the dates', async () => {
    const put = vi.spyOn(api, 'put').mockResolvedValue(CARD);
    open(null);
    const type = (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } });
    const save = () => fireEvent.click(screen.getByRole('button', { name: 'Salvar dias' }));

    type('Fecha no dia', '32');
    type('Vence no dia', '10');
    save();
    expect(screen.getByText('Digite os dois dias, de 1 a 31.')).toBeTruthy();
    type('Fecha no dia', '10');
    save();
    expect(put).not.toHaveBeenCalled();

    type('Fecha no dia', '3');
    save();
    await screen.findByText('Melhor dia de compra');
    expect(put).toHaveBeenCalledWith('/card', { closingDay: 3, dueDay: 10 });
    expect(screen.getByText(/É em 6 dias/).textContent).toContain('paga em 10 de fevereiro');
    expect(screen.getByText(/Próximo vencimento/).textContent).toContain('10 de janeiro, em 12');
  });

  it.each([
    [3, 'Sua fatura vence em 3 dias'],
    [1, 'Sua fatura vence amanhã'],
    [0, 'Sua fatura vence hoje'],
  ])('highlights the bill %i days before it is due', (daysToDue, text) => {
    open({ ...CARD, daysToDue });
    expect(screen.getByText(text)).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/atrasad|em aberto/i);
  });

  it('closes only the card dates and brings them back', () => {
    open(CARD);
    fireEvent.click(screen.getByRole('button', { name: 'Fechar datas do cartão' }));
    expect(screen.queryByText('Melhor dia de compra')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Recomendações' })).toBeTruthy();
    expect(isOpen()).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Ver datas do cartão' }));
    expect(screen.getByText('Melhor dia de compra')).toBeTruthy();
  });

  it('warns on the closing day', () => {
    open({ ...CARD, closesToday: true });
    expect(screen.getByText(/pode entrar nesta fatura ou na próxima/)).toBeTruthy();
  });
});
