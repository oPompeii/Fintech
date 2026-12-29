import type { Request } from 'express';
import rateLimit from 'express-rate-limit';

// Só tentativas com erro contam: quem acerta a senha não gasta o limite
const failedLogins = (limit: number, keyGenerator: (req: Request) => string) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    keyGenerator,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: 'Muitas tentativas de login. Aguarde 15 minutos e tente de novo.',
      code: 'TOO_MANY_REQUESTS',
    },
  });

// O Cloudflare, na frente do Render, preenche CF-Connecting-IP.
// O X-Forwarded-For não serve aqui, porque o cliente pode falsificá-lo.
const byIp = failedLogins(20, (req) => req.get('cf-connecting-ip') ?? req.ip ?? 'unknown');

// Não depende do IP: vale mesmo se o ataque vier de vários endereços
const byEmail = failedLogins(10, (req) =>
  String(req.body?.email).trim().toLowerCase().slice(0, 254)
);

export const loginLimiter = [byIp, byEmail];
