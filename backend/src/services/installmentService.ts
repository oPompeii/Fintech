import { PrismaClient } from '@prisma/client';
import { getInstallmentDueDates, splitAmount, todayInSaoPaulo } from '../utils/billing';
import { NotFoundError, ValidationError } from '../types';
import type { CreateInstallmentDTO, InstallmentData } from '../types';

const prisma = new PrismaClient();

export const installmentService = {
  async list(userId: number): Promise<InstallmentData[]> {
    const purchases = await prisma.installment.findMany({
      where: { userId },
      include: { transactions: { orderBy: { installmentNumber: 'asc' } } },
      orderBy: { purchaseDate: 'desc' },
    });
    const today = new Date(todayInSaoPaulo());

    return purchases.map(({ id, description, category, totalAmount, count, transactions }) => {
      const upcoming = transactions.filter((parcel) => parcel.date >= today);
      const cents = upcoming.reduce((sum, parcel) => sum + Math.round(parcel.amount * 100), 0);
      const next = upcoming[0];
      return {
        id,
        description,
        category,
        totalAmount,
        count,
        remainingCount: upcoming.length,
        remainingAmount: cents / 100,
        next: next
          ? {
              number: next.installmentNumber!,
              amount: next.amount,
              dueDate: next.date.toISOString(),
            }
          : null,
      };
    });
  },

  async create(userId: number, data: CreateInstallmentDTO): Promise<void> {
    const card = await prisma.card.findUnique({ where: { userId } });
    if (!card) {
      throw new ValidationError(
        'Cadastre os dias do cartão antes de registrar uma compra parcelada',
      );
    }

    const { description, category, totalAmount, count, purchaseDate } = data;
    const dates = getInstallmentDueDates(purchaseDate, count, card);
    const amounts = splitAmount(totalAmount, count);

    // Cada parcela é uma despesa na data em que a fatura vence
    await prisma.installment.create({
      data: {
        userId,
        description,
        category,
        totalAmount,
        count,
        purchaseDate: new Date(purchaseDate),
        transactions: {
          createMany: {
            data: dates.map((date, i) => ({
              userId,
              description: `${description} (${i + 1} de ${count})`,
              amount: amounts[i],
              type: 'expense',
              category,
              date: new Date(date),
              installmentNumber: i + 1,
            })),
          },
        },
      },
    });
  },

  async delete(userId: number, id: number): Promise<void> {
    // O dono faz parte da busca, e as parcelas são apagadas junto (onDelete: Cascade)
    const { count } = await prisma.installment.deleteMany({ where: { id, userId } });
    if (count === 0) {
      throw new NotFoundError('Compra parcelada não encontrada');
    }
  },
};
