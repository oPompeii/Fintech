import bcrypt from 'bcrypt';
import request from 'supertest';

const mockFindUnique = jest.fn();
jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn(() => ({ user: { findUnique: mockFindUnique } })),
}));

import app from './app';

const PASSWORD = 'segredo123';
const hash = bcrypt.hashSync(PASSWORD, 4);

beforeEach(() => {
  mockFindUnique.mockImplementation(({ where }) =>
    Promise.resolve({ id: 1, email: where.email, password: hash, createdAt: new Date(), aiConsentAt: null })
  );
});

const login = (email: string, password: string, ip: string) =>
  request(app).post('/auth/login').set('CF-Connecting-IP', ip).send({ email, password });

describe('limite de tentativas de login', () => {
  it('bloqueia o e-mail após 10 erros, mesmo com IPs e maiúsculas diferentes', async () => {
    for (let i = 0; i < 10; i++) {
      expect((await login('ana@exemplo.com', 'errada1', `10.0.0.${i}`)).status).toBe(401);
    }

    const blocked = await login('Ana@Exemplo.com', PASSWORD, '10.0.0.99');
    expect(blocked.status).toBe(429);
    expect(blocked.body.error).toContain('Aguarde 15 minutos');
    expect((await login('bia@exemplo.com', PASSWORD, '10.0.0.99')).status).toBe(200);
  });

  it('bloqueia o IP após 20 erros em e-mails diferentes', async () => {
    for (let i = 0; i < 20; i++) {
      expect((await login(`u${i}@exemplo.com`, 'errada1', '10.0.1.1')).status).toBe(401);
    }

    // Trocar o X-Forwarded-For não contorna o bloqueio
    const spoofed = await login('novo@exemplo.com', PASSWORD, '10.0.1.1').set('X-Forwarded-For', '1.2.3.4');
    expect(spoofed.status).toBe(429);
    expect((await login('novo@exemplo.com', PASSWORD, '10.0.1.2')).status).toBe(200);
  });

  it('não conta logins corretos', async () => {
    for (let i = 0; i < 25; i++) {
      expect((await login('caio@exemplo.com', PASSWORD, '10.0.2.1')).status).toBe(200);
    }
  });
});
