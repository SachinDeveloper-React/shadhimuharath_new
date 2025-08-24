import { getUserMatchSummary } from '@services/logic';
import { create } from 'zustand';

export interface MatchUser {
  userId: string;
  fullName: string;
  age: number;
  profileImage: string;
  location: string;
  height: string;
}

interface MatchStore {
  matches: MatchUser[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  fetchMatches: () => Promise<void>;
  refreshMatches: () => Promise<void>;
}

export const useMatchStore = create<MatchStore>((set, get) => ({
  matches: [],
  loading: false,
  refreshing: false,
  error: null,

  fetchMatches: async () => {
    set({ loading: true, error: null });
    try {
      const response = await getUserMatchSummary();
      set({ matches: response?.data?.data ?? [], loading: false });
    } catch (error: any) {
      set({
        error:
          error?.response?.data?.message ||
          error?.message ||
          'Failed to fetch matches',
        loading: false,
      });
    }
  },

  refreshMatches: async () => {
    set({ refreshing: true, error: null });
    try {
      const response = await getUserMatchSummary();
      set({ matches: response?.data?.data ?? [], refreshing: false });
    } catch (error: any) {
      set({
        error:
          error?.response?.data?.message ||
          error?.message ||
          'Failed to refresh matches',
        refreshing: false,
      });
    }
  },
}));
