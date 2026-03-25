import { apiRequest } from "../lib/api";

export async function createRoomApi(token: string, payload: { title: string; mainLanguage?: string; topic?: string }) {
  return apiRequest<any>("/api/v1/rooms", {
    method: "POST",
    token,
    body: payload,
  });
}
