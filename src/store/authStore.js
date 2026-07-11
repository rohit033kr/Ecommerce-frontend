import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      accessToken: null,

      setAccessToken: (token) => set({ accessToken: token }),

      login: (user, accessToken) => set({ user, accessToken }),

      logout: () => set({ user: null, accessToken: null }),
    }),
    {
      name: "auth-storage",
      // Only persist `user` to localStorage — never persist the access token itself.
      // It lives in memory only; a fresh one is fetched via refresh on page reload.
      partialize: (state) => ({ user: state.user }),
    }
  )
);