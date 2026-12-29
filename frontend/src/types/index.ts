// Authentication
export interface User {
  id: number;
  email: string;
  createdAt: string;
  aiConsent: boolean;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

// Transactions
export interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: 'expense' | 'income';
  category: string;
  date: string;
  userId: number;
  createdAt: string;
}

export interface CreateTransactionDTO {
  description: string;
  amount: number;
  type: 'expense' | 'income';
  date: string;
  category: string;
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
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiErrorBody {
  error: string;
  code: string;
  details?: Record<string, unknown>;
}
