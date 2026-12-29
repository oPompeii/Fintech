import { create } from 'zustand';
import type { Insight } from '../types';
import { api } from '../services/api';

interface InsightsStore {
  insights: Insight[];
  requested: boolean;
  loading: boolean;
  failed: boolean;
  fetchInsights: () => Promise<void>;
  reset: () => void;
}

// Incremented on reset so a late response never reaches the next user
let session = 0;

export const useInsightsStore = create<InsightsStore>((set, get) => ({
  insights: [],
  requested: false,
  loading: false,
  failed: false,

  // Each request calls the AI, so it runs once per session, not once per page
  fetchInsights: async () => {
    if (get().requested) return;
    set({ requested: true, loading: true, failed: false });
    const current = session;
    try {
      const insights = await api.get<Insight[]>('/dashboard/insights');
      if (current === session) set({ insights, loading: false });
    } catch {
      // Insights are optional: the page works without them, and the next page tries again
      if (current === session) set({ requested: false, loading: false, failed: true });
    }
  },

  reset: () => {
    session += 1;
    set({ insights: [], requested: false, loading: false, failed: false });
  },
}));
