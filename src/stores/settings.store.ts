import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "mima-light" | "mima-dark";

interface SettingsState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      theme: "mima-light",
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set({
          theme: get().theme === "mima-light" ? "mima-dark" : "mima-light",
        }),
    }),
    { name: "mima-settings" }
  )
);
