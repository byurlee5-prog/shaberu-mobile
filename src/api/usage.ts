import { apiRequest } from "../lib/api";

export async function getUsageStatus(token: string) {
  return apiRequest<any>("/api/v1/usage/status", {
    method: "GET",
    token,
  });
}
