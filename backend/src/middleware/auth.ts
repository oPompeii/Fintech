import { Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import type { AuthRequest, AuthPayload } from '../types';

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Token não fornecido' });
      return;
    }

    const token = authHeader.slice(7);
    const payload = verifyToken(token);

    req.user = payload as AuthPayload;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Token inválido ou expirado' });
  }
}
