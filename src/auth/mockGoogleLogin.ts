import { DEFAULT_FREE_MINUTES } from "./constants";
import type { AuthSession } from "./types";

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * 실제 Google OAuth 붙이기 전까지 쓰는 목업 로그인.
 * 추후 expo-auth-session / Firebase Auth / Supabase Auth로 교체 가능.
 */
export async function mockGoogleLogin(): Promise<AuthSession> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    status: "authenticated",
    provider: "google",
    isGuest: false,
    profile: {
      userId: `google-${Date.now()}`,
      displayName: "Shaberu User",
      photoUrl: null,
      email: "sample@shaberu.app",
      nativeLanguage: "KR",
      learningLanguages: ["JP", "EN"],
      interests: ["일상 대화", "자유 토크"],
      bio: "구글 로그인 사용자",
    },
    usage: {
      dailyFreeMinutes: DEFAULT_FREE_MINUTES,
      usedMinutesToday: 0,
      lastTrackedDate: todayKey(),
      plan: "free",
    },
  };
}
