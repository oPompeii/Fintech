import { Response, NextFunction } from 'express';
import { z } from 'zod';
import { transactionService } from '../services/transactionService';
import { accountService } from '../services/accountService';
import { aiService, CATEGORIES } from '../services/aiService';
import type { AuthRequest } from '../types';

const createTransactionSchema = z.object({
  description: z.string().min(1).max(255),
  amount: z.number().positive(),
  type: z.enum(['expense', 'income']),
  date: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
  category: z.enum(CATEGORIES).optional(),
});

export const transactionController = {
  async create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Não autenticado' });
        return;
      }

      const data = createTransactionSchema.parse(req.body);
      const transaction = await transactionService.createTransaction(req.user.id, data);

      res.status(201).json({
        success: true,
        data: transaction,
      });
    } catch (error) {
      next(error);
    }
  },

  async list(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Não autenticado' });
        return;
      }

      const transactions = await transactionService.getTransactions(req.user.id);
      res.status(200).json({
        success: true,
        data: transactions,
      });
    } catch (error) {
      next(error);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Não autenticado' });
        return;
      }

      const id = parseInt(req.params.id, 10);
      const transaction = await transactionService.getTransactionById(req.user.id, id);

      res.status(200).json({
        success: true,
        data: transaction,
      });
    } catch (error) {
      next(error);
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Não autenticado' });
        return;
      }

      const id = parseInt(req.params.id, 10);
      await transactionService.deleteTransaction(req.user.id, id);

      res.status(200).json({
        success: true,
        message: 'Transação deletada',
      });
    } catch (error) {
      next(error);
    }
  },

  async getDashboardSummary(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Não autenticado' });
        return;
      }

      const summary = await transactionService.getDashboardSummary(req.user.id);
      res.status(200).json({
        success: true,
        data: summary,
      });
    } catch (error) {
      next(error);
    }
  },

  async getCategories(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Não autenticado' });
        return;
      }

      const categories = await transactionService.getTransactionsByCategory(req.user.id);
      res.status(200).json({
        success: true,
        data: categories,
      });
    } catch (error) {
      next(error);
    }
  },

  async getInsights(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Não autenticado' });
        return;
      }

      // Sem autorização, nenhum dado sai para o Gemini
      if (!(await accountService.hasAiConsent(req.user.id))) {
        res.status(200).json({ success: true, data: [] });
        return;
      }

      const transactions = await transactionService.getTransactions(req.user.id);
      const insights = await aiService.generateInsights(transactions);

      const formattedInsights = insights.map((message) => ({
        message,
        type: message.includes('⚠️') ? 'warning' : message.includes('✅') ? 'success' : 'info',
      }));

      res.status(200).json({
        success: true,
        data: formattedInsights,
      });
    } catch (error) {
      next(error);
    }
  },
};
