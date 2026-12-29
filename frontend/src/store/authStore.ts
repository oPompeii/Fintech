import { create } from 'zustand';
import type { AuthState, User } from '../types';
import { api } from '../services/api';
import { useCardStore } from './cardStore';
import { useInsightsStore } from './insightsStore';
import { useTransactionStore } from './transactionStore';

interface AuthStoreActions {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, acceptedTerms: boolean) => Promise<void>;
  setAiConsent: (enabled: boolean) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setError: (error: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  checkAuth: () => Promise<void>;
}

type AuthStore = AuthState & AuthStoreActions;

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}

/** Set when the mascot has opened its balloon by itself in this session */
export const BALLOON_KEY = 'mf-balloon';

function startSession(token: string) {
  sessionStorage.setItem('token', token);
  sessionStorage.removeItem(BALLOON_KEY);
}

const initialToken = sessionStorage.getItem('token');

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: initialToken,
  isLoading: !!initialToken,
  error: null,

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post<{ user: User; token: string }>('/auth/login', {
        email,
        password,
      });
      startSession(response.token);
      set({ user: response.user, token: response.token, isLoading: false });
    } catch (error) {
      const errorMessage = getErrorMessage(error, 'Erro ao fazer login');
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  register: async (email: string, password: string, acceptedTerms: boolean) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post<{ user: User; token: string }>('/auth/register', {
        email,
        password,
        acceptedTerms,
      });
      startSession(response.token);
      set({ user: response.user, token: response.token, isLoading: false });
    } catch (error) {
      const errorMessage = getErrorMessage(error, 'Erro ao registrar');
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  setAiConsent: async (enabled: boolean) => {
    const user = await api.put<User>('/account/ai-consent', { enabled });
    // Drops insights already on screen, or lets them load for the first time
    useInsightsStore.getState().reset();
    set({ user });
  },

  logout: () => {
    sessionStorage.removeItem('token');
    // The next user on this tab must not see data from this one
    useTransactionStore.getState().reset();
    useInsightsStore.getState().reset();
    useCardStore.getState().reset();
    set({ user: null, token: null, error: null });
  },

  setUser: (user: User | null) => set({ user }),
  setToken: (token: string | null) => set({ token }),
  setError: (error: string | null) => set({ error }),
  setLoading: (isLoading: boolean) => set({ isLoading }),

  checkAuth: async () => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      set({ user: null, token: null, isLoading: false });
      return;
    }

    set({ token, isLoading: true });
    try {
      const user = await api.get<User>('/auth/me');
      set({ user, isLoading: false });
    } catch {
      sessionStorage.removeItem('token');
      set({ user: null, token: null, isLoading: false });
    }
  },
}));
