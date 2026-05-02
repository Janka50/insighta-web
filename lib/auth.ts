import { getMe } from "./api";
import type { User } from "@/types";

export async function getCurrentUser(): Promise<User | null> {
  const user = await getMe();
  if (!user) return null;
  return { id: user.id, username: user.username, role: user.role as "admin" | "analyst" };
}

export function isAdmin(user: User | null): boolean {
  return user?.role === "admin";
}