import AsyncStorage from "@react-native-async-storage/async-storage";
import { AUTH_STORAGE_KEY, buildGuestSession } from "./constants";
import type { AuthSession } from "./types";

export async function loadSession(): Promise<AuthSession> {
  try {
    const raw = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return buildGuestSession();

    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed?.profile?.userId) return buildGuestSession();

    return parsed;
  } catch {
    return buildGuestSession();
  }
}

export async function saveSession(session: AuthSession): Promise<void> {
  await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export async function clearSession(): Promise<void> {
  await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
}
