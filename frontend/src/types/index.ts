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
  /** Purchase this expense is an installment of */
  installmentId: number | null;
}

export interface CreateTransactionDTO {
  description: string;
  amount: number;
  type: 'expense' | 'income';
  date: string;
  category: string;
}

// Card and installment purchases
export interface CardDays {
  closingDay: number;
  dueDay: number;
}

/** Dates are calendar days, such as 2027-01-10, calculated by the API */
export interface Card extends CardDays {
  nextDueDate: string;
  daysToDue: number;
  bestPurchaseDate: string;
  daysToBestPurchase: number;
  bestPurchaseDueDate: string;
  closesToday: boolean;
}

export interface Installment {
  id: number;
  description: string;
  category: string;
  totalAmount: number;
  count: number;
  remainingCount: number;
  remainingAmount: number;
  next: { number: number; amount: number; dueDate: string } | null;
}

export interface CreateInstallmentDTO {
  description: string;
  category: string;
  totalAmount: number;
  count: number;
  purchaseDate: string;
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
