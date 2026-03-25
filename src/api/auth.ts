import { apiRequest } from "../lib/api";

function makeNickname() {
  const suffix = Date.now().toString(36).slice(-6);
  return `testuser_${suffix}`;
}

export async function signup() {
  const body = {
    mcc: "450",
    otp_token: "1234",
  };

  for (let i = 0; i < 3; i += 1) {
    try {
      return await apiRequest<any>("/api/v1/auth/signup", {
        method: "POST",
        body: {
          ...body,
          nickname: makeNickname(),
        },
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (!message.includes("HTTP 409") && !message.includes("USER_ALREADY_EXISTS")) {
        throw error;
      }
    }
  }

  throw new Error("회원 생성 재시도 실패");
}

export async function getMe(token: string) {
  return apiRequest<any>("/api/v1/auth/me", {
    method: "GET",
    token,
  });
}
