"use client";

import { create } from "zustand";
import type { User } from "@/types";
import { getMe, logout as apiLogout } from "@/lib/api";

interface AuthState {
  user: User | null;
  loading: boolean;
  initialized: boolean;
  fetchUser: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  loading: true,
  initialized: false,

  fetchUser: async () => {
    set({ loading: true });
    try {
      const data = await getMe();
      if (data) {
        set({
          user: { id: data.id, username: data.username, role: data.role as "admin" | "analyst" },
          loading: false,
          initialized: true,
        });
      } else {
        set({ user: null, loading: false, initialized: true });
      }
    } catch {
      set({ user: null, loading: false, initialized: true });
    }
  },

  logout: async () => {
    try { await apiLogout(); } catch {}
    set({ user: null, initialized: true });
    window.location.href = "/login";
  },
}));