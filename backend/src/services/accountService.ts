import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import { toUserData } from './authService';
import { NotFoundError, ValidationError } from '../types';
import type { AccountExport, UserData } from '../types';

const prisma = new PrismaClient();

export const accountService = {
  async hasAiConsent(userId: number): Promise<boolean> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { aiConsentAt: true },
    });
    return !!user?.aiConsentAt;
  },

  async setAiConsent(userId: number, enabled: unknown): Promise<UserData> {
    if (typeof enabled !== 'boolean') {
      throw new ValidationError('Informe se a IA deve ficar ligada ou desligada');
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: { aiConsentAt: enabled ? new Date() : null },
    });
    return toUserData(user);
  },

  async exportData(userId: number): Promise<AccountExport> {
    // Seleção explícita: o hash da senha nunca entra no arquivo
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        email: true,
        createdAt: true,
        termsVersion: true,
        termsAcceptedAt: true,
        aiConsentAt: true,
        transactions: {
          select: {
            description: true,
            amount: true,
            type: true,
            category: true,
            date: true,
            createdAt: true,
          },
          orderBy: { date: 'desc' },
        },
        card: { select: { closingDay: true, dueDay: true } },
        installments: {
          select: {
            description: true,
            category: true,
            totalAmount: true,
            count: true,
            purchaseDate: true,
          },
          orderBy: { purchaseDate: 'desc' },
        },
      },
    });

    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    const { transactions, card, installments, ...account } = user;
    return { exportedAt: new Date(), account, transactions, card, installments };
  },

  async deleteAccount(userId: number, password: unknown): Promise<void> {
    if (typeof password !== 'string' || !password) {
      throw new ValidationError('Digite sua senha para excluir a conta');
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    // Erro 400, e não 401: a sessão continua válida, só a senha está errada
    if (!(await bcrypt.compare(password, user.password))) {
      throw new ValidationError('Senha incorreta');
    }

    // Transações, cartão e parcelas são apagados junto (onDelete: Cascade)
    await prisma.user.delete({ where: { id: userId } });
  },
};
