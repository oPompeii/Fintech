import { PrismaClient } from '@prisma/client';
import { accountService } from './accountService';
import { aiService } from './aiService';
import { todayInSaoPaulo } from '../utils/billing';
import { ValidationError, NotFoundError } from '../types';
import type { CreateTransactionDTO, TransactionData, DashboardSummary, TransactionByCategory } from '../types';

const prisma = new PrismaClient();

// Parcelas que ainda não venceram ficam fora do saldo, dos gráficos e da lista
const postedTransactions = (userId: number) => ({
  userId,
  OR: [{ installmentId: null }, { date: { lte: new Date(todayInSaoPaulo()) } }],
});

export const transactionService = {
  async createTransaction(
    userId: number,
    data: CreateTransactionDTO
  ): Promise<TransactionData> {
    // Validar dados
    if (!data.description || data.description.trim().length === 0) {
      throw new ValidationError('Descrição é obrigatória');
    }

    if (data.amount <= 0) {
      throw new ValidationError('Valor deve ser maior que 0');
    }

    if (!['expense', 'income'].includes(data.type)) {
      throw new ValidationError('Tipo deve ser "expense" ou "income"');
    }

    // Usar categoria escolhida pelo usuário, ou categorizar com IA se ele autorizou
    let category = data.category;
    if (!category) {
      category = (await accountService.hasAiConsent(userId))
        ? await aiService.categorizeTransaction(data.description)
        : 'Outro';
    }

    // Criar transação
    const transaction = await prisma.transaction.create({
      data: {
        userId,
        description: data.description,
        amount: data.amount,
        type: data.type,
        category,
        date: new Date(data.date),
      },
    });

    return {
      id: transaction.id,
      userId: transaction.userId,
      description: transaction.description,
      amount: transaction.amount,
      type: transaction.type as 'expense' | 'income',
      category: transaction.category,
      date: transaction.date.toISOString(),
      createdAt: transaction.createdAt.toISOString(),
      installmentId: transaction.installmentId,
    };
  },

  async getTransactions(userId: number): Promise<TransactionData[]> {
    const transactions = await prisma.transaction.findMany({
      where: postedTransactions(userId),
      orderBy: { date: 'desc' },
    });

    return transactions.map((t) => ({
      id: t.id,
      userId: t.userId,
      description: t.description,
      amount: t.amount,
      type: t.type as 'expense' | 'income',
      category: t.category,
      date: t.date.toISOString(),
      createdAt: t.createdAt.toISOString(),
      installmentId: t.installmentId,
    }));
  },

  async getTransactionById(userId: number, id: number): Promise<TransactionData> {
    const transaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction || transaction.userId !== userId) {
      throw new NotFoundError('Transação não encontrada');
    }

    return {
      id: transaction.id,
      userId: transaction.userId,
      description: transaction.description,
      amount: transaction.amount,
      type: transaction.type as 'expense' | 'income',
      category: transaction.category,
      date: transaction.date.toISOString(),
      createdAt: transaction.createdAt.toISOString(),
      installmentId: transaction.installmentId,
    };
  },

  async deleteTransaction(userId: number, id: number): Promise<void> {
    const transaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction || transaction.userId !== userId) {
      throw new NotFoundError('Transação não encontrada');
    }

    // Apagar uma parcela sozinha deixaria a compra com o total errado
    if (transaction.installmentId) {
      throw new ValidationError('Esta despesa é uma parcela. Exclua a compra parcelada');
    }

    await prisma.transaction.delete({
      where: { id },
    });
  },

  async getDashboardSummary(userId: number): Promise<DashboardSummary> {
    const transactions = await prisma.transaction.findMany({
      where: postedTransactions(userId),
    });

    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      transactionCount: transactions.length,
    };
  },

  async getTransactionsByCategory(userId: number): Promise<TransactionByCategory[]> {
    const transactions = await prisma.transaction.findMany({
      where: { ...postedTransactions(userId), type: 'expense' },
    });

    const totalExpense = transactions.reduce((sum, t) => sum + t.amount, 0);

    const categorized = transactions.reduce(
      (acc, t) => {
        const existing = acc.find((x) => x.category === t.category);
        if (existing) {
          existing.amount += t.amount;
        } else {
          acc.push({ category: t.category, amount: t.amount });
        }
        return acc;
      },
      [] as { category: string; amount: number }[]
    );

    return categorized.map((cat) => ({
      category: cat.category,
      amount: cat.amount,
      percentage: totalExpense > 0 ? (cat.amount / totalExpense) * 100 : 0,
    }));
  },
};
