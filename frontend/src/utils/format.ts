import type { Transaction } from '../types';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatCurrency(value: number): string {
  return currency.format(value);
}

export function formatSignedCurrency({
  type,
  amount,
}: Pick<Transaction, 'type' | 'amount'>): string {
  return `${type === 'expense' ? '−' : '+'}${formatCurrency(amount)}`;
}

export function formatPercent(value: number, digits = 1): string {
  return `${value.toLocaleString('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`;
}

// Transaction dates are stored at midnight UTC, so they are always read in UTC
export function formatDay(date: string): string {
  const parsed = new Date(date);
  const day = String(parsed.getUTCDate()).padStart(2, '0');
  return `${day} ${formatShortMonth(parsed.getUTCFullYear(), parsed.getUTCMonth())}`;
}

/** "4 de janeiro" */
export function formatLongDay(date: string): string {
  return new Date(date).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
}

export function formatShortMonth(year: number, month: number): string {
  return new Date(year, month).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
}

export function formatMonthYear(year: number, month: number): string {
  const label = new Date(year, month).toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

// The API stores this category without the accent
export function categoryLabel(category: string): string {
  return category === 'Salario' ? 'Salário' : category;
}

export function stripEmoji(text: string): string {
  return text.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').trim();
}

/** Accepts "49,90", "49.90" and "1.234,56". Returns null when it is not a positive amount. */
export function parseAmount(input: string): number | null {
  const text = input.trim();
  const isBrazilian = text.includes(',') || /^\d{1,3}(\.\d{3})+$/.test(text);
  const normalized = isBrazilian ? text.replace(/\./g, '').replace(',', '.') : text;
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const amount = Number(normalized);
  return amount > 0 ? amount : null;
}

export function todayISO(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${String(now.getDate()).padStart(2, '0')}`;
}
