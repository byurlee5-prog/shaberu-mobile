import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { buildGuestSession } from "./constants";
import { mockGoogleLogin } from "./mockGoogleLogin";
import { clearSession, loadSession, saveSession } from "./storage";
import type { AuthContextValue, AuthSession, UpdateProfileInput } from "./types";

export const AuthContext = createContext<AuthContextValue | null>(null);

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function withDailyReset(session: AuthSession): AuthSession {
  const today = todayKey();
  if (session.usage.lastTrackedDate === today) return session;

  return {
    ...session,
    usage: {
      ...session.usage,
      usedMinutesToday: 0,
      lastTrackedDate: today,
    },
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isBooting, setIsBooting] = useState(true);
  const [session, setSession] = useState<AuthSession>(buildGuestSession());

  useEffect(() => {
    let alive = true;

    (async () => {
      const loaded = withDailyReset(await loadSession());
      if (!alive) return;

      setSession(loaded);
      await saveSession(loaded);
      setIsBooting(false);
    })();

    return () => {
      alive = false;
    };
  }, []);

  const commit = useCallback(async (next: AuthSession) => {
    setSession(next);
    await saveSession(next);
  }, []);

  const signInAsGuest = useCallback(async () => {
    const next = buildGuestSession();
    await commit(next);
  }, [commit]);

  const signInWithGoogle = useCallback(async () => {
    const next = await mockGoogleLogin();
    await commit(next);
  }, [commit]);

  const signOut = useCallback(async () => {
    await clearSession();
    const next = buildGuestSession();
    await commit(next);
  }, [commit]);

  const updateProfile = useCallback(
    async (input: UpdateProfileInput) => {
      const next: AuthSession = {
        ...session,
        profile: {
          ...session.profile,
          ...input,
        },
      };
      await commit(next);
    },
    [commit, session],
  );

  const spendMinutes = useCallback(
    async (minutes: number) => {
      const safeMinutes = Number.isFinite(minutes) ? Math.max(0, Math.floor(minutes)) : 0;
      const reset = withDailyReset(session);

      const next: AuthSession = {
        ...reset,
        usage: {
          ...reset.usage,
          usedMinutesToday: reset.usage.usedMinutesToday + safeMinutes,
        },
      };

      await commit(next);
    },
    [commit, session],
  );

  const resetDailyUsageIfNeeded = useCallback(async () => {
    const next = withDailyReset(session);
    if (
      next.usage.usedMinutesToday !== session.usage.usedMinutesToday ||
      next.usage.lastTrackedDate !== session.usage.lastTrackedDate
    ) {
      await commit(next);
    }
  }, [commit, session]);

  const value = useMemo<AuthContextValue>(
    () => ({
      isBooting,
      isSignedIn: session.status === "authenticated",
      isGuest: session.isGuest,
      session,
      signInAsGuest,
      signInWithGoogle,
      signOut,
      updateProfile,
      spendMinutes,
      resetDailyUsageIfNeeded,
    }),
    [
      isBooting,
      session,
      signInAsGuest,
      signInWithGoogle,
      signOut,
      updateProfile,
      spendMinutes,
      resetDailyUsageIfNeeded,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
