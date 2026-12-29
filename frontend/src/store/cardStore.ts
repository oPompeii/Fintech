import { create } from 'zustand';
import type { Card, CardDays } from '../types';
import { api } from '../services/api';

interface CardStore {
  card: Card | null;
  status: 'idle' | 'loading' | 'ready' | 'failed';
  /** The user closed the dates in the mascot's balloon. Lasts until the next login or reload */
  datesHidden: boolean;
  toggleDates: () => void;
  fetchCard: () => Promise<void>;
  saveCard: (days: CardDays) => Promise<void>;
  deleteCard: () => Promise<void>;
  reset: () => void;
}

// Incremented on reset so a late response never reaches the next user
let session = 0;

export const useCardStore = create<CardStore>((set, get) => ({
  card: null,
  status: 'idle',
  datesHidden: false,

  toggleDates: () => set((state) => ({ datesHidden: !state.datesHidden })),

  fetchCard: async () => {
    const { status } = get();
    if (status === 'loading' || status === 'ready') return;
    set({ status: 'loading' });
    const current = session;
    try {
      const card = await api.get<Card | null>('/card');
      if (current === session) set({ card, status: 'ready' });
    } catch {
      // The rest of the app works without the card, and the next page tries again
      if (current === session) set({ status: 'failed' });
    }
  },

  saveCard: async (days) => {
    const card = await api.put<Card>('/card', days);
    set({ card, status: 'ready' });
  },

  deleteCard: async () => {
    await api.delete('/card');
    set({ card: null });
  },

  reset: () => {
    session += 1;
    set({ card: null, status: 'idle', datesHidden: false });
  },
}));
