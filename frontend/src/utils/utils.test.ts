import { describe, expect, it } from 'vitest';
import type { Transaction } from '../types';
import {
  categoryLabel,
  formatCurrency,
  formatDay,
  formatLongDay,
  formatMonthYear,
  formatPercent,
  formatSignedCurrency,
  parseAmount,
  stripEmoji,
  todayISO,
} from './format';
import { getFlow, getSavingsRate } from './flow';

const plain = (text: string) => text.replace(/\u00a0/g, ' ');

describe('format', () => {
  it('formats values the Brazilian way', () => {
    expect(plain(formatCurrency(1450))).toBe('R$ 1.450,00');
    expect(plain(formatSignedCurrency({ type: 'expense', amount: 74.5 }))).toBe('−R$ 74,50');
    expect(formatPercent(39.14)).toBe('39,1%');
    expect(formatMonthYear(2026, 11)).toBe('Dezembro de 2026');
    expect(formatDay('2026-12-01T00:00:00.000Z')).toBe('01 dez');
    expect(formatLongDay('2027-01-04')).toBe('4 de janeiro');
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

const at = (date: string, type: Transaction['type'], amount: number) =>
  ({ date: `${date}T00:00:00.000Z`, type, amount }) as Transaction;

describe('getFlow', () => {
  // 2026-12-29 is a Tuesday
  const today = '2026-12-29';

  it('keeps the first day of the month in its own month', () => {
    const list = [at('2026-12-01', 'income', 100), at('2026-11-30', 'expense', 40)];
    expect(getFlow(list, 'month', today)).toEqual([
      { label: 'nov', income: 0, expense: 40 },
      { label: 'dez', income: 100, expense: 0 },
    ]);
  });

  it('shows the last 14 days, with empty days at zero', () => {
    const list = [
      at('2026-12-29', 'expense', 10),
      at('2026-12-29', 'expense', 5),
      at('2026-12-16', 'income', 7),
      at('2026-12-15', 'expense', 99),
      at('2026-12-30', 'expense', 99),
    ];
    const flow = getFlow(list, 'day', today);
    expect(flow).toHaveLength(14);
    expect(flow[0]).toEqual({ label: '16 dez', income: 7, expense: 0 });
    expect(flow[13]).toEqual({ label: '29 dez', income: 0, expense: 15 });
    expect(flow.reduce((sum, point) => sum + point.expense, 0)).toBe(15);
  });

  it('groups weeks from Monday to Sunday', () => {
    const list = [
      at('2026-12-28', 'expense', 1),
      at('2026-12-27', 'expense', 2),
      at('2026-12-21', 'expense', 4),
      at('2026-12-20', 'expense', 8),
    ];
    const flow = getFlow(list, 'week', today);
    expect(flow.slice(-3)).toEqual([
      { label: '14 dez', income: 0, expense: 8 },
      { label: '21 dez', income: 0, expense: 6 },
      { label: '28 dez', income: 0, expense: 1 },
    ]);
  });
});

describe('getSavingsRate', () => {
  it('uses only the month and can be negative', () => {
    const list = [
      at('2026-12-05', 'income', 1000),
      at('2026-12-10', 'expense', 250),
      at('2026-11-10', 'expense', 9000),
    ];
    expect(getSavingsRate(list, '2026-12')).toBe(75);
    expect(getSavingsRate([...list, at('2026-12-11', 'expense', 950)], '2026-12')).toBe(-20);
    expect(getSavingsRate(list, '2026-11')).toBeNull();
  });
});
