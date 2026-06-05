import { create } from "zustand";

type Theme = "light" | "dark";

type AppState = {
  theme: Theme;
  billingCycle: "monthly" | "yearly";
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setBillingCycle: (cycle: "monthly" | "yearly") => void;
};

export const useAppStore = create<AppState>((set) => ({
  theme: "light",
  billingCycle: "monthly",
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
  setBillingCycle: (billingCycle) => set({ billingCycle })
}));
