import bcrypt from 'bcrypt';
import { PrismaClient, type User } from '@prisma/client';
import { generateToken } from '../utils/jwt';
import { AuthenticationError, ValidationError } from '../types';
import { TERMS_VERSION } from '../config/legal';
import type { UserData } from '../types';

const prisma = new PrismaClient();

interface AuthResponse {
  user: UserData;
  token: string;
}

export function toUserData(user: User): UserData {
  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
    aiConsent: user.aiConsentAt !== null,
  };
}

export const authService = {
  async register(
    email: string,
    password: string,
    acceptedTerms: boolean
  ): Promise<AuthResponse> {
    // Validar email
    if (!email || !email.includes('@')) {
      throw new ValidationError('Email inválido');
    }

    // Validar senha
    if (!password || password.length < 6) {
      throw new ValidationError('Senha deve ter no mínimo 6 caracteres');
    }

    // O aceite precisa ser explícito: só o valor true conta
    if (acceptedTerms !== true) {
      throw new ValidationError('É preciso aceitar os Termos de Uso para criar a conta');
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
        termsVersion: TERMS_VERSION,
        termsAcceptedAt: new Date(),
      },
    });

    // Gerar token
    const token = generateToken({
      id: user.id,
      email: user.email,
    });

    return {
      user: toUserData(user),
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
      user: toUserData(user),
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

    return toUserData(user);
  },
};
