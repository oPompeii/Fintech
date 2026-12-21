import type { Transaction } from '../types';
import { formatShortMonth } from './format';

export interface MonthlyFlow {
  month: string;
  income: number;
  expense: number;
}

/** Totals per month in UTC, keeping the most recent `limit` months that have transactions. */
export function getMonthlyFlow(transactions: Transaction[], limit = 7): MonthlyFlow[] {
  const totals = new Map<string, { income: number; expense: number }>();

  for (const { date, type, amount } of transactions) {
    const key = new Date(date).toISOString().slice(0, 7);
    const month = totals.get(key) ?? { income: 0, expense: 0 };
    month[type] += amount;
    totals.set(key, month);
  }

  return [...totals.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-limit)
    .map(([key, total]) => {
      const [year, month] = key.split('-').map(Number);
      return { month: formatShortMonth(year, month - 1), ...total };
    });
}
