import { api, primeCsrf } from "./api";
import type { User } from "@/types/dashboard";

interface LoginResponse {
  user: User;
}

interface MeResponse {
  user: User;
}

export async function login(email: string, password: string, remember = false): Promise<User> {
  await primeCsrf();
  const { data } = await api.post<LoginResponse>("/api/login", { email, password, remember });
  return data.user;
}

export async function logout(): Promise<void> {
  await api.post("/api/logout");
}

export async function fetchMe(): Promise<User> {
  const { data } = await api.get<MeResponse>("/api/me");
  return data.user;
}
