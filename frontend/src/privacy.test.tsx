import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import StorageNotice from './components/StorageNotice';
import RegisterPage from './pages/RegisterPage';
import { api } from './services/api';

const renderInRouter = (page: ReactElement) => render(<MemoryRouter>{page}</MemoryRouter>);

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('StorageNotice', () => {
  it('does not come back after being dismissed', () => {
    renderInRouter(<StorageNotice />);
    fireEvent.click(screen.getByRole('button', { name: 'Entendi' }));
    expect(screen.queryByRole('region')).toBeNull();

    cleanup();
    renderInRouter(<StorageNotice />);
    expect(screen.queryByRole('region')).toBeNull();
  });
});

describe('RegisterPage', () => {
  it('starts unchecked and only registers after the terms are accepted', async () => {
    const post = vi.spyOn(api, 'post').mockRejectedValue(new Error('parou aqui'));
    renderInRouter(<RegisterPage />);
    const type = (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } });
    const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Criar conta' }));
    const terms = screen.getByRole<HTMLInputElement>('checkbox');

    type('E-mail', 'ana@exemplo.com');
    type('Senha', 'segredo123');
    type('Confirmar senha', 'segredo123');
    expect(terms.checked).toBe(false);

    submit();
    expect(post).not.toHaveBeenCalled();
    expect(screen.getByText('Marque a caixa para criar a conta.')).toBeTruthy();

    fireEvent.click(terms);
    submit();
    await screen.findByText('parou aqui');
    expect(post).toHaveBeenCalledWith(
      '/auth/register',
      expect.objectContaining({ acceptedTerms: true })
    );
  });
});
