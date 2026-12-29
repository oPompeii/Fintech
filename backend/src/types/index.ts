import { Request } from 'express';
import type { CardDays, CardSchedule } from '../utils/billing';

// User
export interface UserData {
  id: number;
  email: string;
  createdAt: string;
  aiConsent: boolean;
}

export interface AuthPayload {
  id: number;
  email: string;
}

// Request customizado com user
export interface AuthRequest extends Request {
  user?: AuthPayload;
}

// Transaction
export interface CreateTransactionDTO {
  description: string;
  amount: number;
  type: 'expense' | 'income';
  date: string;
  category?: string;
}

export interface TransactionData {
  id: number;
  userId: number;
  description: string;
  amount: number;
  type: 'expense' | 'income';
  category: string;
  date: string;
  createdAt: string;
  /** Compra parcelada a que esta despesa pertence */
  installmentId: number | null;
}

// Cartão e compras parceladas
export type CardData = CardDays & CardSchedule;

export interface CreateInstallmentDTO {
  description: string;
  category: string;
  totalAmount: number;
  count: number;
  /** AAAA-MM-DD */
  purchaseDate: string;
}

export interface InstallmentData {
  id: number;
  description: string;
  category: string;
  totalAmount: number;
  count: number;
  remainingCount: number;
  remainingAmount: number;
  next: { number: number; amount: number; dueDate: string } | null;
}

// Dashboard
export interface DashboardSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionCount: number;
}

export interface TransactionByCategory {
  category: string;
  amount: number;
  percentage: number;
}

export interface Insight {
  message: string;
  type: 'info' | 'warning' | 'success';
}

// API Response
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiError {
  error: string;
  code: string;
  details?: Record<string, unknown>;
}

// Errors
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthenticationError';
  }
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

// Account
export interface AccountExport {
  exportedAt: Date;
  account: {
    email: string;
    createdAt: Date;
    termsVersion: string | null;
    termsAcceptedAt: Date | null;
    aiConsentAt: Date | null;
  };
  transactions: {
    description: string;
    amount: number;
    type: string;
    category: string;
    date: Date;
    createdAt: Date;
  }[];
  card: CardDays | null;
  installments: {
    description: string;
    category: string;
    totalAmount: number;
    count: number;
    purchaseDate: Date;
  }[];
}
