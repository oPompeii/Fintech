import request from 'supertest';

const mockCard = { findUnique: jest.fn(), upsert: jest.fn(), deleteMany: jest.fn() };
const mockInstallment = { findMany: jest.fn(), create: jest.fn(), deleteMany: jest.fn() };
const mockTransaction = {
  findMany: jest.fn(),
  findUnique: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn(() => ({
    card: mockCard,
    installment: mockInstallment,
    transaction: mockTransaction,
    $transaction: (queries: Promise<unknown>[]) => Promise.all(queries),
  })),
}));

import app from './app';
import { generateToken } from './utils/jwt';

const auth = `Bearer ${generateToken({ id: 1, email: 'ana@exemplo.com' })}`;
const send = (method: 'get' | 'put' | 'post' | 'delete', path: string, body?: object) =>
  request(app)[method](path).set('Authorization', auth).send(body);

beforeEach(() => {
  jest.resetAllMocks();
  // Só a data é fixa: os temporizadores do supertest continuam normais
  jest.useFakeTimers({
    now: new Date('2026-12-29T15:00:00Z'),
    doNotFake: [
      'nextTick',
      'setImmediate',
      'setTimeout',
      'setInterval',
      'clearTimeout',
      'clearInterval',
      'queueMicrotask',
      'performance',
      'hrtime',
    ],
  });
  mockInstallment.findMany.mockResolvedValue([]);
  mockCard.upsert.mockImplementation(({ create }) => Promise.resolve(create));
});
afterEach(() => jest.useRealTimers());

describe('/card', () => {
  it('exige login', async () => {
    for (const method of ['get', 'put', 'delete'] as const) {
      expect((await request(app)[method]('/card')).status).toBe(401);
    }
  });

  it('devolve null sem cartão e as datas com cartão', async () => {
    mockCard.findUnique.mockResolvedValueOnce(null);
    expect((await send('get', '/card')).body.data).toBeNull();

    mockCard.findUnique.mockResolvedValue({ userId: 1, closingDay: 3, dueDay: 10 });
    expect((await send('get', '/card')).body.data).toMatchObject({
      closingDay: 3,
      nextDueDate: '2027-01-10',
      bestPurchaseDate: '2027-01-04',
    });
  });

  it('usa o usuário do token e ignora o do corpo', async () => {
    const res = await send('put', '/card', {
      closingDay: 3,
      dueDay: 10,
      userId: 2,
      number: '4111',
    });

    expect(res.status).toBe(200);
    const days = { closingDay: 3, dueDay: 10 };
    expect(mockCard.upsert).toHaveBeenCalledWith({
      where: { userId: 1 },
      create: { userId: 1, ...days },
      update: days,
    });
  });

  it.each([
    [{}],
    [{ closingDay: 0, dueDay: 10 }],
    [{ closingDay: 3, dueDay: 32 }],
    [{ closingDay: 3.5, dueDay: 10 }],
    [{ closingDay: '3', dueDay: 10 }],
    [{ closingDay: 10, dueDay: 10 }],
  ])('recusa %j', async (body) => {
    const res = await send('put', '/card', body);
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/dias/);
    expect(mockCard.upsert).not.toHaveBeenCalled();
  });

  it('ao mudar os dias, muda só as parcelas que ainda vão vencer', async () => {
    mockInstallment.findMany.mockResolvedValue([
      {
        purchaseDate: new Date('2026-11-20'),
        count: 3,
        transactions: [
          { id: 72, installmentNumber: 2 },
          { id: 73, installmentNumber: 3 },
        ],
      },
    ]);

    await send('put', '/card', { closingDay: 5, dueDay: 15 });

    const { where, include } = mockInstallment.findMany.mock.calls[0][0];
    expect(where).toEqual({ userId: 1 });
    expect(include.transactions.where).toEqual({ date: { gt: new Date('2026-12-29') } });
    expect(mockTransaction.update.mock.calls.map(([query]) => query)).toEqual([
      { where: { id: 72 }, data: { date: new Date('2027-01-15') } },
      { where: { id: 73 }, data: { date: new Date('2027-02-15') } },
    ]);
  });

  it('apaga só o cartão do dono', async () => {
    expect((await send('delete', '/card?userId=2')).status).toBe(200);
    expect(mockCard.deleteMany).toHaveBeenCalledWith({ where: { userId: 1 } });
  });
});

describe('/installments', () => {
  const purchase = {
    description: 'Geladeira',
    category: 'Habitação',
    totalAmount: 1000,
    count: 3,
    purchaseDate: '2026-12-29',
  };

  it('exige login', async () => {
    expect((await request(app).get('/installments')).status).toBe(401);
    expect((await request(app).post('/installments')).status).toBe(401);
    expect((await request(app).delete('/installments/1')).status).toBe(401);
  });

  it('pede os dias do cartão antes', async () => {
    mockCard.findUnique.mockResolvedValue(null);
    const res = await send('post', '/installments', purchase);
    expect(res.status).toBe(400);
    expect(res.body.error).toContain('dias do cartão');
  });

  it('cria uma despesa por fatura, somando o total', async () => {
    mockCard.findUnique.mockResolvedValue({ closingDay: 3, dueDay: 10 });

    expect((await send('post', '/installments', { ...purchase, userId: 2 })).status).toBe(201);

    const { data } = mockInstallment.create.mock.calls[0][0];
    expect(data.userId).toBe(1);
    const rows = data.transactions.createMany.data;
    expect(rows.map((row: { date: Date }) => row.date.toISOString().slice(0, 10))).toEqual([
      '2027-01-10',
      '2027-02-10',
      '2027-03-10',
    ]);
    expect(rows.map((row: { amount: number }) => row.amount)).toEqual([333.34, 333.33, 333.33]);
    expect(rows[1]).toMatchObject({
      userId: 1,
      type: 'expense',
      description: 'Geladeira (2 de 3)',
    });
  });

  it.each([
    ['count', 1],
    ['count', 49],
    ['count', 2.5],
    ['totalAmount', -10],
    ['totalAmount', 0.02],
    ['totalAmount', '10'],
    ['description', '   '],
    ['category', 'Inventada'],
    ['purchaseDate', '2026-02-30'],
    ['purchaseDate', '2026-13-01'],
    ['purchaseDate', 'ontem'],
    ['purchaseDate', undefined],
  ])('recusa %s = %p com uma mensagem em português', async (field, value) => {
    const res = await send('post', '/installments', { ...purchase, [field]: value });
    expect(res.status).toBe(400);
    expect(res.body.error).not.toMatch(/required|expected|invalid /i);
    expect(mockInstallment.create).not.toHaveBeenCalled();
  });

  it('informa a próxima parcela e quanto falta', async () => {
    const parcel = (installmentNumber: number, date: string, amount: number) => ({
      installmentNumber,
      amount,
      date: new Date(date),
    });
    mockInstallment.findMany.mockResolvedValue([
      {
        ...purchase,
        id: 5,
        transactions: [
          parcel(1, '2026-12-10', 333.34),
          parcel(2, '2026-12-29', 333.33), // vence hoje: ainda é a próxima
          parcel(3, '2027-01-29', 333.33),
        ],
      },
    ]);

    const [item] = (await send('get', '/installments')).body.data;
    expect(item).toMatchObject({ id: 5, remainingCount: 2, remainingAmount: 666.66 });
    expect(item.next.number).toBe(2);
  });

  it('não exclui a compra de outra pessoa', async () => {
    mockInstallment.deleteMany.mockResolvedValue({ count: 0 });
    expect((await send('delete', '/installments/7')).status).toBe(404);
    expect(mockInstallment.deleteMany).toHaveBeenCalledWith({ where: { id: 7, userId: 1 } });
    expect((await send('delete', '/installments/abc')).status).toBe(400);
  });

  it('não deixa excluir uma parcela sozinha', async () => {
    mockTransaction.findUnique.mockResolvedValue({ id: 72, userId: 1, installmentId: 5 });
    expect((await send('delete', '/transactions/72')).status).toBe(400);
    expect(mockTransaction.delete).not.toHaveBeenCalled();
  });
});
