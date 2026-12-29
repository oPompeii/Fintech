// Datas do cartão, sem hora: um dia é sempre um texto "AAAA-MM-DD" no fuso de São Paulo

export interface CardDays {
  closingDay: number;
  dueDay: number;
}

export interface CardSchedule {
  nextDueDate: string;
  daysToDue: number;
  bestPurchaseDate: string;
  daysToBestPurchase: number;
  /** Vencimento da fatura de quem compra no melhor dia */
  bestPurchaseDueDate: string;
  closesToday: boolean;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function todayInSaoPaulo(now = new Date()): string {
  // en-CA escreve a data como AAAA-MM-DD
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

const format = (date: Date): string => date.toISOString().slice(0, 10);

const addDays = (date: string, days: number): string =>
  format(new Date(Date.parse(date) + days * DAY_MS));

const daysBetween = (from: string, to: string): number =>
  Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);

// Meses contados desde o ano 0, para somar e subtrair sem tratar a virada de ano
const monthIndex = (date: string): number =>
  Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1;

/** Dia 29, 30 ou 31 vira o último dia nos meses mais curtos. */
function dayInMonth(month: number, day: number): string {
  const year = Math.floor(month / 12);
  const lastDay = new Date(Date.UTC(year, (month % 12) + 1, 0)).getUTCDate();
  return format(new Date(Date.UTC(year, month % 12, Math.min(day, lastDay))));
}

/** Primeira ocorrência do dia do vencimento depois do fechamento da fatura. */
function dueDateOf(closingMonth: number, { closingDay, dueDay }: CardDays): string {
  const closing = dayInMonth(closingMonth, closingDay);
  const sameMonth = dayInMonth(closingMonth, dueDay);
  return sameMonth > closing ? sameMonth : dayInMonth(closingMonth + 1, dueDay);
}

/** Vencimentos das parcelas. No dia do fechamento, a compra conta na fatura seguinte. */
export function getInstallmentDueDates(
  purchaseDate: string,
  installments: number,
  card: CardDays,
): string[] {
  const month = monthIndex(purchaseDate);
  const first = purchaseDate < dayInMonth(month, card.closingDay) ? month : month + 1;
  return Array.from({ length: installments }, (_, i) => dueDateOf(first + i, card));
}

export function getCardSchedule(card: CardDays, today: string): CardSchedule {
  const month = monthIndex(today);
  // A fatura que vence agora pode ter fechado até dois meses antes
  const months = [month - 2, month - 1, month, month + 1];

  const nextDueDate = months.map((m) => dueDateOf(m, card)).find((date) => date >= today)!;
  const bestPurchaseDate = months
    .map((m) => addDays(dayInMonth(m, card.closingDay), 1))
    .find((date) => date >= today)!;

  return {
    nextDueDate,
    daysToDue: daysBetween(today, nextDueDate),
    bestPurchaseDate,
    daysToBestPurchase: daysBetween(today, bestPurchaseDate),
    bestPurchaseDueDate: getInstallmentDueDates(bestPurchaseDate, 1, card)[0],
    closesToday: today === dayInMonth(month, card.closingDay),
  };
}

/** Divide em centavos; a primeira parcela fica com a sobra, e a soma dá o total exato. */
export function splitAmount(total: number, installments: number): number[] {
  const cents = Math.round(total * 100);
  const base = Math.floor(cents / installments);
  return Array.from(
    { length: installments },
    (_, i) => (i === 0 ? cents - base * (installments - 1) : base) / 100,
  );
}
