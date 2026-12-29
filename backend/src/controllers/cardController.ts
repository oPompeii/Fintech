import { Response } from 'express';
import { z } from 'zod';
import { CATEGORIES } from '../services/aiService';
import { cardService } from '../services/cardService';
import { installmentService } from '../services/installmentService';
import { ValidationError } from '../types';
import type { AuthRequest } from '../types';

const DAY_MESSAGE = 'Os dias precisam ser números inteiros de 1 a 31';
const day = z
  .number({ required_error: DAY_MESSAGE, invalid_type_error: DAY_MESSAGE })
  .int(DAY_MESSAGE)
  .min(1, DAY_MESSAGE)
  .max(31, DAY_MESSAGE);

const cardSchema = z
  .object({ closingDay: day, dueDay: day })
  .refine(({ closingDay, dueDay }) => closingDay !== dueDay, {
    message: 'O fechamento e o vencimento precisam ser em dias diferentes',
  });

const isRealDate = (text: string) => {
  const date = new Date(text);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
};

const installmentSchema = z
  .object({
    description: z
      .string()
      .trim()
      .min(1, 'Descrição é obrigatória')
      .max(200, 'Descrição muito longa'),
    category: z.enum(CATEGORIES, { message: 'Categoria inválida' }),
    totalAmount: z
      .number({ message: 'Valor inválido' })
      .positive('Valor deve ser maior que 0')
      .max(10_000_000, 'Valor muito alto'),
    count: z
      .number({ message: 'Número de parcelas inválido' })
      .int('Número de parcelas inválido')
      .min(2, 'Informe pelo menos 2 parcelas')
      .max(48, 'O limite é de 48 parcelas'),
    purchaseDate: z
      .string({ message: 'Data da compra inválida' })
      .regex(/^20\d{2}-\d{2}-\d{2}$/, 'Data da compra inválida')
      .refine(isRealDate, 'Data da compra inválida'),
  })
  .refine(({ totalAmount, count }) => Math.round(totalAmount * 100) >= count, {
    message: 'Cada parcela precisa ter pelo menos 1 centavo',
  });

function parse<T extends z.ZodTypeAny>(schema: T, body: unknown): z.output<T> {
  const result = schema.safeParse(body);
  if (!result.success) throw new ValidationError(result.error.issues[0].message);
  return result.data;
}

// O authMiddleware garante req.user, que vem do token; erros assíncronos vão para o errorHandler
export const cardController = {
  async get(req: AuthRequest, res: Response): Promise<void> {
    res.status(200).json({ success: true, data: await cardService.getCard(req.user!.id) });
  },

  async save(req: AuthRequest, res: Response): Promise<void> {
    const card = await cardService.saveCard(req.user!.id, parse(cardSchema, req.body));
    res.status(200).json({ success: true, data: card });
  },

  async delete(req: AuthRequest, res: Response): Promise<void> {
    await cardService.deleteCard(req.user!.id);
    res.status(200).json({ success: true });
  },
};

export const installmentController = {
  async list(req: AuthRequest, res: Response): Promise<void> {
    res.status(200).json({ success: true, data: await installmentService.list(req.user!.id) });
  },

  async create(req: AuthRequest, res: Response): Promise<void> {
    await installmentService.create(req.user!.id, parse(installmentSchema, req.body));
    res.status(201).json({ success: true });
  },

  async delete(req: AuthRequest, res: Response): Promise<void> {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) {
      throw new ValidationError('Compra parcelada inválida');
    }
    await installmentService.delete(req.user!.id, id);
    res.status(200).json({ success: true });
  },
};
