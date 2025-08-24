import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { deleteToken, getToken, mmkvStorage, saveToken } from '@app/widget';

type User = {
  id: string;
  isNumberVerified: boolean;
  mobileNumber: string;
  role: string;
};

type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  profileComplete: boolean;

  login: (
    token: string,
    user: User | null,
    profileComplete: boolean,
  ) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  markProfileComplete: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      profileComplete: false,

      login: async (token, user, profileComplete) => {
        await saveToken(token);
        set({ isAuthenticated: true, user, profileComplete });
      },

      logout: async () => {
        await deleteToken();
        set({ isAuthenticated: false, user: null, profileComplete: false });
      },

      restoreSession: async () => {
        const token = await getToken();
        if (token) {
          set({ isAuthenticated: true });
        }
      },

      markProfileComplete: () => set({ profileComplete: true }),
    }),
    {
      name: 'shadhi-auth-storage',
      storage: mmkvStorage,
      partialize: state => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        profileComplete: state.profileComplete,
      }),
    },
  ),
);
