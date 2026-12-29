import type { Transaction } from '../types';
import { formatDay, formatShortMonth } from './format';

export type FlowPeriod = 'day' | 'week' | 'month';

export interface FlowPoint {
  label: string;
  income: number;
  expense: number;
}

export const FLOW_RANGE: Record<FlowPeriod, string> = {
  day: 'Últimos 14 dias',
  week: 'Últimas 8 semanas, de segunda a domingo',
  month: 'Últimos 7 meses com transações',
};

const DAY_MS = 24 * 60 * 60 * 1000;

function sumInto(point: FlowPoint, { type, amount }: Transaction) {
  point[type] += amount;
}

/** Consecutive blocks of days ending in the one that contains today. Empty blocks stay at zero. */
function getDayBlocks(
  transactions: Transaction[],
  lastStart: number,
  days: number,
  count: number
): FlowPoint[] {
  const firstStart = lastStart - (count - 1) * days * DAY_MS;
  const points = Array.from({ length: count }, (_, i) => ({
    label: formatDay(new Date(firstStart + i * days * DAY_MS).toISOString()),
    income: 0,
    expense: 0,
  }));
  for (const transaction of transactions) {
    const index = Math.floor((Date.parse(transaction.date) - firstStart) / (days * DAY_MS));
    if (points[index]) sumInto(points[index], transaction);
  }
  return points;
}

/** Totals per month in UTC, keeping the most recent `limit` months that have transactions. */
function getMonths(transactions: Transaction[], limit = 7): FlowPoint[] {
  const months = new Map<string, FlowPoint>();
  for (const transaction of transactions) {
    const key = transaction.date.slice(0, 7);
    const [year, month] = key.split('-').map(Number);
    const point = months.get(key) ?? {
      label: formatShortMonth(year, month - 1),
      income: 0,
      expense: 0,
    };
    sumInto(point, transaction);
    months.set(key, point);
  }
  return [...months.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-limit)
    .map(([, point]) => point);
}

/** `today` is a calendar day, such as 2026-12-29. */
export function getFlow(
  transactions: Transaction[],
  period: FlowPeriod,
  today: string
): FlowPoint[] {
  if (period === 'month') return getMonths(transactions);
  const start = Date.parse(today);
  if (period === 'day') return getDayBlocks(transactions, start, 1, 14);
  const daysSinceMonday = (new Date(start).getUTCDay() + 6) % 7;
  return getDayBlocks(transactions, start - daysSinceMonday * DAY_MS, 7, 8);
}

/** Share of the month's income that was not spent. Null when there is no income. */
export function getSavingsRate(transactions: Transaction[], month: string): number | null {
  const total = { label: month, income: 0, expense: 0 };
  transactions.filter((t) => t.date.startsWith(month)).forEach((t) => sumInto(total, t));
  return total.income > 0 ? ((total.income - total.expense) / total.income) * 100 : null;
}
