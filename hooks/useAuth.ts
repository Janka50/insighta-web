"use client";
import { create } from "zustand";
import type { User } from "@/types";
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://gender-api-hng.onrender.com";
interface AuthState { user: User | null; loading: boolean; initialized: boolean; fetchUser: () => Promise<void>; logout: () => void; }
export const useAuth = create<AuthState>((set) => ({
  user: null, loading: true, initialized: false,
  fetchUser: async () => {
    set({ loading: true });
    try {
      const token = typeof window !== "undefined" ? sessionStorage.getItem("access_token") : null;
      if (!token) { set({ user: null, loading: false, initialized: true }); return; }
      const res = await fetch(`${BASE_URL}/api/v1/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        const data = await res.json();
        if (data.data) { set({ user: { id: data.data.id, username: data.data.username, role: data.data.role }, loading: false, initialized: true }); return; }
      }
      set({ user: null, loading: false, initialized: true });
    } catch { set({ user: null, loading: false, initialized: true }); }
  },
  logout: () => {
    if (typeof window !== "undefined") { sessionStorage.removeItem("access_token"); sessionStorage.removeItem("refresh_token"); }
    set({ user: null, initialized: false, loading: false });
    window.location.href = "/login";
  },
}));