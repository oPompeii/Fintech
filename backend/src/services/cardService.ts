import { PrismaClient } from '@prisma/client';
import {
  getCardSchedule,
  getInstallmentDueDates,
  todayInSaoPaulo,
  type CardDays,
} from '../utils/billing';
import type { CardData } from '../types';

const prisma = new PrismaClient();

const toCardData = ({ closingDay, dueDay }: CardDays): CardData => ({
  closingDay,
  dueDay,
  ...getCardSchedule({ closingDay, dueDay }, todayInSaoPaulo()),
});

export const cardService = {
  async getCard(userId: number): Promise<CardData | null> {
    const card = await prisma.card.findUnique({ where: { userId } });
    return card && toCardData(card);
  },

  async saveCard(userId: number, { closingDay, dueDay }: CardDays): Promise<CardData> {
    const days = { closingDay, dueDay };
    const purchases = await prisma.installment.findMany({
      where: { userId },
      include: { transactions: { where: { date: { gt: new Date(todayInSaoPaulo()) } } } },
    });

    // As parcelas que ainda vão vencer seguem os dias novos; as que já venceram não mudam
    const moves = purchases.flatMap((purchase) => {
      const purchaseDate = purchase.purchaseDate.toISOString().slice(0, 10);
      const dates = getInstallmentDueDates(purchaseDate, purchase.count, days);
      return purchase.transactions.map((parcel) =>
        prisma.transaction.update({
          where: { id: parcel.id },
          data: { date: new Date(dates[parcel.installmentNumber! - 1]) },
        }),
      );
    });

    const [card] = await prisma.$transaction([
      prisma.card.upsert({ where: { userId }, create: { userId, ...days }, update: days }),
      ...moves,
    ]);
    return toCardData(card as CardDays);
  },

  async deleteCard(userId: number): Promise<void> {
    // deleteMany não falha se o cartão já foi apagado
    await prisma.card.deleteMany({ where: { userId } });
  },
};
