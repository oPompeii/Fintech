import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Limpar dados anteriores
  await prisma.transaction.deleteMany();
  await prisma.user.deleteMany();

  // Criar usuário de teste
  const hashedPassword = await bcrypt.hash('Senha123!', 10);
  const user = await prisma.user.create({
    data: {
      email: 'teste@exemplo.com',
      password: hashedPassword,
    },
  });

  console.log(`Usuário criado: ${user.email}`);

  // Criar transações de exemplo
  const transactions = [
    {
      userId: user.id,
      description: 'Almoço no restaurante',
      amount: 35.5,
      type: 'expense',
      category: 'Alimentação',
      date: new Date('2024-01-15'),
    },
    {
      userId: user.id,
      description: 'Salário',
      amount: 3000,
      type: 'income',
      category: 'Trabalho',
      date: new Date('2024-01-01'),
    },
    {
      userId: user.id,
      description: 'Conta de luz',
      amount: 150,
      type: 'expense',
      category: 'Utilidades',
      date: new Date('2024-01-10'),
    },
    {
      userId: user.id,
      description: 'Cinema',
      amount: 45,
      type: 'expense',
      category: 'Lazer',
      date: new Date('2024-01-20'),
    },
  ];

  for (const transaction of transactions) {
    await prisma.transaction.create({ data: transaction });
  }

  console.log(`${transactions.length} transações criadas`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
