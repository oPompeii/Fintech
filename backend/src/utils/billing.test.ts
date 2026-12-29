import { getCardSchedule, getInstallmentDueDates, splitAmount, todayInSaoPaulo } from './billing';

const card = (closingDay: number, dueDay: number) => ({ closingDay, dueDay });
const dueDate = (purchase: string, closingDay: number, dueDay: number) =>
  getInstallmentDueDates(purchase, 1, card(closingDay, dueDay))[0];

describe('vencimento de uma compra', () => {
  it.each([
    // compra, fechamento, vencimento, paga em
    ['2027-01-02', 3, 10, '2027-01-10'],
    ['2027-01-04', 3, 10, '2027-02-10'],
    ['2027-01-03', 3, 10, '2027-02-10'], // no dia do fechamento, conta na seguinte
    ['2026-12-20', 15, 22, '2027-01-22'], // virada de ano
    ['2026-12-10', 28, 5, '2027-01-05'], // fecha no fim do mês, vence no seguinte
    ['2026-12-29', 28, 5, '2027-02-05'],
    ['2027-02-10', 31, 10, '2027-03-10'], // fecha em 28/02
    ['2028-02-28', 31, 10, '2028-03-10'], // bissexto: fecha em 29/02
    ['2027-02-10', 20, 31, '2027-02-28'], // vence no último dia de fevereiro
    ['2027-04-10', 20, 31, '2027-04-30'],
    ['2027-02-10', 30, 31, '2027-03-31'], // os dois dias caem em 28/02
  ])('compra em %s, fecha %i, vence %i: paga em %s', (purchase, closing, due, expected) => {
    expect(dueDate(purchase, closing, due)).toBe(expected);
  });
});

describe('próximas datas do cartão', () => {
  it('calcula vencimento, melhor dia e dias que faltam', () => {
    expect(getCardSchedule(card(3, 10), '2026-12-29')).toEqual({
      nextDueDate: '2027-01-10',
      daysToDue: 12,
      bestPurchaseDate: '2027-01-04',
      daysToBestPurchase: 6,
      bestPurchaseDueDate: '2027-02-10',
      closesToday: false,
    });
  });

  it('conta o próprio dia do vencimento e o próprio melhor dia como zero', () => {
    expect(getCardSchedule(card(3, 10), '2027-01-10').daysToDue).toBe(0);
    expect(getCardSchedule(card(3, 10), '2027-01-11').nextDueDate).toBe('2027-02-10');
    expect(getCardSchedule(card(3, 10), '2027-01-04').daysToBestPurchase).toBe(0);
  });

  it('reconhece o fechamento em mês curto', () => {
    const schedule = getCardSchedule(card(31, 10), '2027-02-28');
    expect(schedule).toMatchObject({ closesToday: true, bestPurchaseDate: '2027-03-01' });
    expect(getCardSchedule(card(31, 10), '2027-03-28').closesToday).toBe(false);
  });

  it('acha uma data futura para todas as combinações, todos os dias de dois anos', () => {
    for (let time = Date.UTC(2027, 0, 1); time < Date.UTC(2029, 0, 1); time += 86_400_000) {
      const today = new Date(time).toISOString().slice(0, 10);
      for (let closing = 1; closing <= 31; closing++) {
        for (let due = 1; due <= 31; due++) {
          if (closing === due) continue;
          const s = getCardSchedule(card(closing, due), today);
          const ok =
            s.daysToDue >= 0 &&
            s.daysToDue <= 61 &&
            s.daysToBestPurchase >= 0 &&
            s.daysToBestPurchase <= 31 &&
            s.bestPurchaseDueDate > s.bestPurchaseDate;
          if (!ok) throw new Error(`${today} ${closing}/${due}: ${JSON.stringify(s)}`);
        }
      }
    }
  });
});

describe('parcelas', () => {
  it('vencem em faturas seguidas', () => {
    expect(getInstallmentDueDates('2026-11-20', 4, card(25, 31))).toEqual([
      '2026-11-30',
      '2026-12-31',
      '2027-01-31',
      '2027-02-28',
    ]);
  });

  it('somam exatamente o total', () => {
    expect(splitAmount(100, 3)).toEqual([33.34, 33.33, 33.33]);
    expect(splitAmount(1299.9, 10)).toEqual(Array(10).fill(129.99));
  });
});

it('usa o dia de São Paulo, não o do servidor', () => {
  expect(todayInSaoPaulo(new Date('2027-01-01T02:59:00Z'))).toBe('2026-12-31');
  expect(todayInSaoPaulo(new Date('2027-01-01T03:00:00Z'))).toBe('2027-01-01');
});
