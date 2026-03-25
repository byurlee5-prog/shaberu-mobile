const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();

if (!apiBaseUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_BASE_URL is not set. Set it in eas.json before building the app."
  );
}

export const API_BASE_URL = apiBaseUrl.replace(/\/$/, "");
