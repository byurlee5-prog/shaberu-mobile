import type { AuthSession } from "./types";

export const AUTH_STORAGE_KEY = "shaberu.auth.session.v1";
export const DEFAULT_FREE_MINUTES = 90;

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function buildGuestSession(): AuthSession {
  return {
    status: "guest",
    provider: "guest",
    isGuest: true,
    profile: {
      userId: "guest-local",
      displayName: "Guest",
      photoUrl: null,
      email: null,
      nativeLanguage: "KR",
      learningLanguages: ["JP"],
      interests: ["일상 대화"],
      bio: "가볍게 들어보고 말해보는 중",
    },
    usage: {
      dailyFreeMinutes: DEFAULT_FREE_MINUTES,
      usedMinutesToday: 0,
      lastTrackedDate: todayKey(),
      plan: "free",
    },
  };
}
