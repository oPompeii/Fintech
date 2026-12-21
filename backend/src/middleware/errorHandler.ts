import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';
import {
  ValidationError,
  AuthenticationError,
  NotFoundError,
} from '../types';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  logger.error(err.message);

  if (err instanceof ValidationError) {
    res.status(400).json({
      error: err.message,
      code: 'VALIDATION_ERROR',
    });
    return;
  }

  if (err instanceof AuthenticationError) {
    res.status(401).json({
      error: err.message,
      code: 'AUTHENTICATION_ERROR',
    });
    return;
  }

  if (err instanceof NotFoundError) {
    res.status(404).json({
      error: err.message,
      code: 'NOT_FOUND',
    });
    return;
  }

  if (err.message.includes('Unique constraint failed')) {
    res.status(409).json({
      error: 'Recurso já existe',
      code: 'CONFLICT',
    });
    return;
  }

  res.status(500).json({
    error: 'Erro interno do servidor',
    code: 'INTERNAL_SERVER_ERROR',
  });
}
