import { create } from 'zustand';
import type { Insight } from '../types';
import { api } from '../services/api';

interface InsightsStore {
  insights: Insight[];
  requested: boolean;
  fetchInsights: () => Promise<void>;
  reset: () => void;
}

// Incremented on reset so a late response never reaches the next user
let session = 0;

export const useInsightsStore = create<InsightsStore>((set, get) => ({
  insights: [],
  requested: false,

  // Each request calls the AI, so it runs once per session, not once per page
  fetchInsights: async () => {
    if (get().requested) return;
    set({ requested: true });
    const current = session;
    try {
      const insights = await api.get<Insight[]>('/dashboard/insights');
      if (current === session) set({ insights });
    } catch {
      // Insights are optional: the page works without them
    }
  },

  reset: () => {
    session += 1;
    set({ insights: [], requested: false });
  },
}));
