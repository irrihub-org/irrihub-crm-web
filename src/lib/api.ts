import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8200";

export const api = axios.create({
  baseURL,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

let csrfPrimed = false;

export async function primeCsrf(): Promise<void> {
  if (csrfPrimed) return;
  await api.get("/sanctum/csrf-cookie");
  csrfPrimed = true;
}
