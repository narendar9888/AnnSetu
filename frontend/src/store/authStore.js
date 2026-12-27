import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { socketClient } from '@/services/socketClient';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setAuth: (user, token) => {
        socketClient.connect(token);
        set({ user, token, isAuthenticated: true });
      },

      updateUserProfile: (patch) => {
        const current = get().user;
        if (!current) return;
        set({ user: { ...current, ...patch } });
      },

      logout: () => {
        socketClient.disconnect();
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'annsetu_auth',
    }
  )
);
