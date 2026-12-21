import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import { generateToken } from '../utils/jwt';
import { AuthenticationError, ValidationError } from '../types';
import type { UserData } from '../types';

const prisma = new PrismaClient();

interface AuthResponse {
  user: UserData;
  token: string;
}

export const authService = {
  async register(email: string, password: string): Promise<AuthResponse> {
    // Validar email
    if (!email || !email.includes('@')) {
      throw new ValidationError('Email inválido');
    }

    // Validar senha
    if (!password || password.length < 6) {
      throw new ValidationError('Senha deve ter no mínimo 6 caracteres');
    }

    // Verificar se usuário já existe
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ValidationError('Email já registrado');
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Criar usuário
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    // Gerar token
    const token = generateToken({
      id: user.id,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt.toISOString(),
      },
      token,
    };
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    // Validar inputs
    if (!email || !password) {
      throw new ValidationError('Email e senha são obrigatórios');
    }

    // Buscar usuário
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new AuthenticationError('Email ou senha incorretos');
    }

    // Verificar senha
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new AuthenticationError('Email ou senha incorretos');
    }

    // Gerar token
    const token = generateToken({
      id: user.id,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt.toISOString(),
      },
      token,
    };
  },

  async getUserById(id: number): Promise<UserData> {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new AuthenticationError('Usuário não encontrado');
    }

    return {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt.toISOString(),
    };
  },
};
