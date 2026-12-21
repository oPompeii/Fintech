import { describe, expect, it } from 'vitest';
import type { Transaction } from '../types';
import {
  categoryLabel,
  formatCurrency,
  formatDay,
  formatMonthYear,
  formatPercent,
  formatSignedCurrency,
  parseAmount,
  stripEmoji,
  todayISO,
} from './format';
import { getMonthlyFlow } from './monthlyFlow';

const plain = (text: string) => text.replace(/\u00a0/g, ' ');

describe('format', () => {
  it('formats values the Brazilian way', () => {
    expect(plain(formatCurrency(1450))).toBe('R$ 1.450,00');
    expect(plain(formatSignedCurrency({ type: 'expense', amount: 74.5 }))).toBe('−R$ 74,50');
    expect(formatPercent(39.14)).toBe('39,1%');
    expect(formatMonthYear(2026, 11)).toBe('Dezembro de 2026');
    expect(formatDay('2026-12-01T00:00:00.000Z')).toBe('01 dez');
    expect(categoryLabel('Salario')).toBe('Salário');
    expect(stripEmoji('⚠️ Gastos altos em 3 categorias')).toBe('Gastos altos em 3 categorias');
  });

  it.each([
    ['49,90', 49.9],
    ['49.90', 49.9],
    ['1.234,56', 1234.56],
    ['1.500', 1500],
    ['30', 30],
    ['0', null],
    ['-5', null],
    ['abc', null],
    ['', null],
    ['1,999', null],
  ])('parses the amount %s', (input, expected) => {
    expect(parseAmount(input)).toBe(expected);
  });

  it('uses the local calendar day for today', () => {
    expect(todayISO(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05');
  });
});

describe('getMonthlyFlow', () => {
  const at = (date: string, type: Transaction['type'], amount: number) =>
    ({ date, type, amount }) as Transaction;

  it('keeps the first day of the month in its own month', () => {
    const flow = getMonthlyFlow([
      at('2026-12-01T00:00:00.000Z', 'income', 100),
      at('2026-11-30T00:00:00.000Z', 'expense', 40),
    ]);
    expect(flow).toEqual([
      { month: 'nov', income: 0, expense: 40 },
      { month: 'dez', income: 100, expense: 0 },
    ]);
  });
});
