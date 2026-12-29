import { create } from 'zustand';
import type {
  CreateInstallmentDTO,
  CreateTransactionDTO,
  Installment,
  Transaction,
} from '../types';
import { api } from '../services/api';

interface TransactionStoreState {
  transactions: Transaction[];
  installments: Installment[];
  isLoading: boolean;
  error: string | null;
}

interface TransactionStoreActions {
  fetchTransactions: (filters?: Record<string, unknown>) => Promise<void>;
  createTransaction: (data: CreateTransactionDTO) => Promise<Transaction>;
  deleteTransaction: (id: number) => Promise<void>;
  fetchInstallments: () => Promise<void>;
  createInstallment: (data: CreateInstallmentDTO) => Promise<void>;
  deleteInstallment: (id: number) => Promise<void>;
  setError: (error: string | null) => void;
  reset: () => void;
}

type TransactionStore = TransactionStoreState & TransactionStoreActions;

export const useTransactionStore = create<TransactionStore>((set, get) => ({
  transactions: [],
  installments: [],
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

  fetchInstallments: async () => {
    set({ installments: await api.get<Installment[]>('/installments') });
  },

  // Installments already due are also transactions, so both lists are read again
  createInstallment: async (data) => {
    await api.post('/installments', data);
    await Promise.all([get().fetchInstallments(), get().fetchTransactions()]).catch(
      // The purchase was saved: failing here would invite the user to save it twice
      () => set({ error: 'A compra foi salva, mas a lista não atualizou. Recarregue a página.' })
    );
  },

  deleteInstallment: async (id) => {
    await api.delete(`/installments/${id}`);
    set((state) => ({
      installments: state.installments.filter((item) => item.id !== id),
      transactions: state.transactions.filter((t) => t.installmentId !== id),
    }));
  },

  setError: (error: string | null) => set({ error }),

  reset: () => set({ transactions: [], installments: [], error: null, isLoading: false }),
}));
