import { API_BASE_URL } from "./config";

type Method = "GET" | "POST";

export async function apiRequest<T>(
  path: string,
  options: { method?: Method; token?: string | null; body?: unknown } = {}
): Promise<T> {
  const { method = "GET", token, body } = options;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let data: unknown = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!res.ok) {
    throw new Error(typeof data === "string" ? data : `HTTP ${res.status}`);
  }

  return data as T;
}
