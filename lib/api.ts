import axios from "axios";
import type { ProfileFilters, ProfilesResponse, ApiResponse, Profile } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://gender-api-hng.onrender.com";

export const api = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export function getLoginUrl(): string {
  return `${BASE_URL}/api/v1/auth/github/login`;
}

export async function getMe(): Promise<{ id: string; username: string; role: string } | null> {
  try {
    const res = await api.get<ApiResponse<{ id: string; username: string; role: string }>>("/auth/me");
    return res.data.data || null;
  } catch {
    return null;
  }
}

export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}

export async function getProfiles(filters: ProfileFilters = {}): Promise<ProfilesResponse> {
  const params: Record<string, string | number> = {};
  if (filters.gender)     params.gender     = filters.gender;
  if (filters.age_group)  params.age_group  = filters.age_group;
  if (filters.country_id) params.country_id = filters.country_id;
  if (filters.min_age)    params.min_age    = filters.min_age;
  if (filters.max_age)    params.max_age    = filters.max_age;
  if (filters.sort_by)    params.sort_by    = filters.sort_by;
  if (filters.order)      params.order      = filters.order;
  if (filters.page)       params.page       = filters.page;
  if (filters.limit)      params.limit      = filters.limit;
  if (filters.min_gender_probability) params.min_gender_probability = filters.min_gender_probability;
  const res = await api.get<ProfilesResponse>("/profiles", { params });
  return res.data;
}

export async function searchProfiles(q: string, filters: ProfileFilters = {}): Promise<ProfilesResponse> {
  const res = await api.get<ProfilesResponse>("/profiles/search", {
    params: { q, page: filters.page || 1, limit: filters.limit || 10 },
  });
  return res.data;
}

export async function exportProfiles(filters: ProfileFilters = {}): Promise<string> {
  const params: Record<string, string | number> = {};
  if (filters.gender)     params.gender     = filters.gender;
  if (filters.country_id) params.country_id = filters.country_id;
  if (filters.age_group)  params.age_group  = filters.age_group;
  const res = await api.get("/profiles/export", { params, responseType: "text" });
  return res.data as string;
}