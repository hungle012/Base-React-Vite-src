import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = { name: string } | null;

type AppState = {
  // counter demo
  count: number;
  inc: () => void;
  dec: () => void;

  // auth demo
  token: string | null;
  user: User;
  login: (name: string) => void;
  logout: () => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      login: (name) => set({ token: "demo-token", user: { name } }),
      logout: () => set({ token: null, user: null }),

      count: 0,
      inc: () => set((s) => ({ count: s.count + 1 })),
      dec: () => set((s) => ({ count: s.count - 1 }))
    }),
    {
      name: "app-store",
      partialize: (s) => ({ token: s.token, user: s.user }) // chỉ lưu auth, không lưu count
    }
  )
);
