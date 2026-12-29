import express from 'express';
import cors from 'cors';
import 'express-async-errors';
import { env } from './config/env';
import { logger } from './config/logger';
import { errorHandler } from './middleware/errorHandler';

import authRoutes from './routes/auth';
import transactionRoutes from './routes/transactions';
import dashboardRoutes from './routes/dashboard';
import accountRoutes from './routes/account';
import { cardRoutes, installmentRoutes } from './routes/card';

const app = express();

// Middlewares globais
app.use(cors({
  origin: (origin, callback) => {
    // Requisições sem origin (curl, Postman, health checks) sempre permitidas
    if (!origin) {
      callback(null, true);
      return;
    }

    // Em desenvolvimento, libera qualquer porta localhost (o Vite pode mudar de porta)
    if (env.isDevelopment && /^http:\/\/localhost:\d+$/.test(origin)) {
      callback(null, true);
      return;
    }

    if (env.CORS_ORIGINS.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error('Não permitido pelo CORS'));
  },
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging de requisições
app.use((req, _res, next) => {
  logger.http(`${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Rotas
app.use('/auth', authRoutes);
app.use('/transactions', transactionRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/account', accountRoutes);
app.use('/card', cardRoutes);
app.use('/installments', installmentRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.path,
  });
});

// Error handler (deve ser o último middleware)
app.use(errorHandler);

export default app;
