import { create } from "zustand";
import type { User } from "firebase/auth";
import { authService } from "../services/auth.service";
import { useUIStore } from "./ui.store";
import type { Credentials } from "../schemas/auth.schema";

interface AuthState {
  user: User | null;
  error: string | null;
  init: () => () => void;
  login: (credentials: Credentials) => Promise<boolean>;
  register: (credentials: Credentials) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  error: null,

  init: () =>
    authService.onAuthStateChanged((user) => {
      set({ user });
      useUIStore.getState().setLoading(false);
    }),

  login: async (credentials) => {
    set({ error: null });

    try {
      await authService.login(credentials);
      return true;
    } catch (error) {
      set({ error: (error as Error).message });
      return false;
    }
  },

  register: async (credentials) => {
    set({ error: null });

    try {
      await authService.register(credentials);
      return true;
    } catch (error) {
      set({ error: (error as Error).message });
      return false;
    }
  },

  logout: async () => {
    useUIStore.getState().setLoading(true);

    try {
      await authService.logout();
    } finally {
      useUIStore.getState().setLoading(false);
    }
  },

  clearError: () => set({ error: null }),
}));
