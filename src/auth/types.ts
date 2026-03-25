export type AuthProviderType = "guest" | "google";
export type AuthStatus = "guest" | "authenticated";
export type UserPlan = "free" | "plus" | "pro";

export type UsageState = {
  dailyFreeMinutes: number;
  usedMinutesToday: number;
  lastTrackedDate: string; // YYYY-MM-DD
  plan: UserPlan;
};

export type UserProfile = {
  userId: string;
  displayName: string;
  photoUrl?: string | null;
  email?: string | null;
  nativeLanguage: string;
  learningLanguages: string[];
  interests: string[];
  bio?: string;
};

export type AuthSession = {
  status: AuthStatus;
  provider: AuthProviderType;
  isGuest: boolean;
  profile: UserProfile;
  usage: UsageState;
};

export type UpdateProfileInput = Partial<
  Pick<
    UserProfile,
    | "displayName"
    | "photoUrl"
    | "email"
    | "nativeLanguage"
    | "learningLanguages"
    | "interests"
    | "bio"
  >
>;

export type AuthContextValue = {
  isBooting: boolean;
  isSignedIn: boolean;
  isGuest: boolean;
  session: AuthSession;
  signInAsGuest: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (input: UpdateProfileInput) => Promise<void>;
  spendMinutes: (minutes: number) => Promise<void>;
  resetDailyUsageIfNeeded: () => Promise<void>;
};
