export interface Profile {
  id: string;
  name: string;
  gender: string;
  gender_probability: number;
  age: number;
  age_group: string;
  country_id: string;
  country_name: string;
  country_probability: number;
  created_at: string;
}

export interface User {
  id: string;
  username: string;
  role: "admin" | "analyst";
}

export interface ApiResponse<T> {
  status: "success" | "error";
  data?: T;
  message?: string;
}

export interface ProfilesResponse {
  status: "success" | "error";
  page: number;
  limit: number;
  total: number;
  data: Profile[];
  message?: string;
}

export interface ProfileFilters {
  gender?: string;
  age_group?: string;
  country_id?: string;
  min_age?: string;
  max_age?: string;
  min_gender_probability?: string;
  sort_by?: string;
  order?: string;
  page?: number;
  limit?: number;
}