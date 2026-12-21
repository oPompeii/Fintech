import { create } from 'zustand';
import type { Transaction, CreateTransactionDTO } from '../types';
import { api } from '../services/api';

interface TransactionStoreState {
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

interface TransactionStoreActions {
  fetchTransactions: (filters?: Record<string, unknown>) => Promise<void>;
  createTransaction: (data: CreateTransactionDTO) => Promise<Transaction>;
  deleteTransaction: (id: number) => Promise<void>;
  setError: (error: string | null) => void;
  reset: () => void;
}

type TransactionStore = TransactionStoreState & TransactionStoreActions;

export const useTransactionStore = create<TransactionStore>((set) => ({
  transactions: [],
  isLoading: false,
  error: null,

  fetchTransactions: async (filters?: Record<string, unknown>) => {
    set({ isLoading: true, error: null });
    try {
      const transactions = await api.get<Transaction[]>('/transactions', { params: filters });
      set({ transactions, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro ao buscar transações';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  createTransaction: async (data: CreateTransactionDTO) => {
    set({ isLoading: true, error: null });
    try {
      const transaction = await api.post<Transaction>('/transactions', data);
      set((state) => ({
        transactions: [transaction, ...state.transactions],
        isLoading: false,
      }));
      return transaction;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro ao criar transação';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  deleteTransaction: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      await api.delete(`/transactions/${id}`);
      set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro ao deletar transação';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  setError: (error: string | null) => set({ error }),

  reset: () => set({ transactions: [], error: null, isLoading: false }),
}));
