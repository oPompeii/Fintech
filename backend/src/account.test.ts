import bcrypt from 'bcrypt';
import request from 'supertest';

const mockUser = {
  findUnique: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};
const mockTransaction = { findMany: jest.fn(), create: jest.fn() };
const mockAi = { categorizeTransaction: jest.fn(), generateInsights: jest.fn() };

jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn(() => ({ user: mockUser, transaction: mockTransaction })),
}));
jest.mock('./services/aiService', () => ({
  aiService: mockAi,
  CATEGORIES: ['Alimentação', 'Outro'],
}));

import app from './app';
import { TERMS_VERSION } from './config/legal';
import { generateToken } from './utils/jwt';

const PASSWORD = 'segredo123';
const user = {
  id: 1,
  email: 'ana@exemplo.com',
  password: bcrypt.hashSync(PASSWORD, 4),
  createdAt: new Date('2026-01-01'),
  updatedAt: new Date('2026-01-01'),
  termsVersion: TERMS_VERSION,
  termsAcceptedAt: new Date('2026-01-01'),
  aiConsentAt: null as Date | null,
};
const bearer = (id: number) => `Bearer ${generateToken({ id, email: user.email })}`;

beforeEach(() => {
  jest.resetAllMocks();
  mockUser.findUnique.mockResolvedValue(user);
});

describe('cadastro', () => {
  const body = { email: user.email, password: PASSWORD };

  it.each([undefined, false, 'true'])('recusa acceptedTerms = %p', async (acceptedTerms) => {
    const res = await request(app).post('/auth/register').send({ ...body, acceptedTerms });

    expect(res.status).toBe(400);
    expect(mockUser.create).not.toHaveBeenCalled();
  });

  it('grava a versão e a data do aceite, com a IA desligada', async () => {
    mockUser.findUnique.mockResolvedValue(null);
    mockUser.create.mockResolvedValue(user);

    const res = await request(app).post('/auth/register').send({ ...body, acceptedTerms: true });

    expect(res.status).toBe(201);
    expect(res.body.data.user.aiConsent).toBe(false);
    const { data } = mockUser.create.mock.calls[0][0];
    expect(data).toMatchObject({ termsVersion: TERMS_VERSION, termsAcceptedAt: expect.any(Date) });
    expect(data).not.toHaveProperty('aiConsentAt');
  });
});

describe('permissão para a IA', () => {
  const transaction = { description: 'Almoço', amount: 30, type: 'expense', date: '2026-01-02' };
  const saved = { ...transaction, id: 9, userId: 1, date: new Date(), createdAt: new Date() };

  it('sem permissão, nada é enviado à IA', async () => {
    mockTransaction.create.mockResolvedValue(saved);

    const insights = await request(app).get('/dashboard/insights').set('Authorization', bearer(1));
    await request(app).post('/transactions').set('Authorization', bearer(1)).send(transaction);

    expect(insights.body.data).toEqual([]);
    expect(mockAi.generateInsights).not.toHaveBeenCalled();
    expect(mockAi.categorizeTransaction).not.toHaveBeenCalled();
    expect(mockTransaction.create.mock.calls[0][0].data.category).toBe('Outro');
  });

  it('com permissão, gera os insights', async () => {
    mockUser.findUnique.mockResolvedValue({ ...user, aiConsentAt: new Date() });
    mockTransaction.findMany.mockResolvedValue([saved]);
    mockAi.generateInsights.mockResolvedValue(['Tudo certo']);

    const res = await request(app).get('/dashboard/insights').set('Authorization', bearer(1));

    expect(res.body.data).toEqual([{ message: 'Tudo certo', type: 'info' }]);
  });

  it('liga, desliga e recusa valores que não são booleanos', async () => {
    mockUser.update.mockImplementation(({ data }) => Promise.resolve({ ...user, ...data }));
    const send = (enabled: unknown) =>
      request(app).put('/account/ai-consent').set('Authorization', bearer(1)).send({ enabled });

    expect((await send(true)).body.data.aiConsent).toBe(true);
    expect((await send(false)).body.data.aiConsent).toBe(false);
    expect((await send('false')).status).toBe(400);
    expect(mockUser.update).toHaveBeenCalledTimes(2);
  });
});

describe('exportação e exclusão', () => {
  it('exige login', async () => {
    expect((await request(app).get('/account/export')).status).toBe(401);
    expect((await request(app).delete('/account')).status).toBe(401);
  });

  it('exporta só os dados do dono e não seleciona a senha', async () => {
    mockUser.findUnique.mockResolvedValue({ email: user.email, transactions: [] });

    const res = await request(app).get('/account/export').set('Authorization', bearer(1));

    expect(res.body.data.account.email).toBe(user.email);
    const query = mockUser.findUnique.mock.calls[0][0];
    expect(query.where).toEqual({ id: 1 });
    expect(query.select).not.toHaveProperty('password');
  });

  it('exclui com a senha certa', async () => {
    const res = await request(app)
      .delete('/account')
      .set('Authorization', bearer(1))
      .send({ password: PASSWORD });

    expect(res.status).toBe(200);
    expect(mockUser.delete).toHaveBeenCalledWith({ where: { id: 1 } });
  });

  it('recusa senha errada e bloqueia depois de 5 tentativas', async () => {
    const attempt = () =>
      request(app).delete('/account').set('Authorization', bearer(2)).send({ password: 'errada' });

    for (let i = 0; i < 5; i++) expect((await attempt()).status).toBe(400);
    expect((await attempt()).status).toBe(429);
    expect(mockUser.delete).not.toHaveBeenCalled();
  });
});
