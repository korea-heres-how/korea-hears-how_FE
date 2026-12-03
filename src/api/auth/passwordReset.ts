import { ApiError, apiRequest } from "../client";
import { toCodeError } from "./invalidCode";
import type { PasswordResetFailReason, PasswordResetVerificationResponse } from "./types";

// 새 비밀번호 저장 실패 오류. reason으로 어떤 안내를 띄울지 고른다. (종류는 types.ts의 PasswordResetFailReason)
export class PasswordResetFailedError extends Error {
  reason: PasswordResetFailReason;

  constructor(reason: PasswordResetFailReason, message: string) {
    super(message);
    this.name = "PasswordResetFailedError";
    this.reason = reason;
  }
}

// POST /api/auth/password-reset/request { email }
// 비밀번호 재설정 인증번호 발송. 보안상 가입되지 않은 이메일이거나 재발송 제한에 걸려도 같은 200 응답이다.
export async function sendResetCode(email: string): Promise<void> {
  await apiRequest("/api/auth/password-reset/request", { method: "POST", body: { email } });
}

// POST /api/auth/password-reset/verify { email, code }
// 맞으면 인증번호를 소비하고, 300초 동안 쓸 수 있는 일회용 resetToken을 돌려준다.
// 틀리거나 만료되면 InvalidCodeError(reason으로 구분).
export async function verifyResetCode(email: string, code: string): Promise<string> {
  try {
    const data = await apiRequest<PasswordResetVerificationResponse>("/api/auth/password-reset/verify", {
      method: "POST",
      body: { email, code },
    });
    return data.resetToken;
  } catch (e) {
    throw toCodeError(e);
  }
}

// POST /api/auth/password-reset/complete { email, resetToken, newPassword }
// 비밀번호를 바꾸고 기존 로그인 토큰을 모두 무효로 만든다. 새 비밀번호로 다시 로그인해야 한다.
export async function resetPassword(email: string, resetToken: string, newPassword: string): Promise<void> {
  try {
    await apiRequest("/api/auth/password-reset/complete", {
      method: "POST",
      body: { email, resetToken, newPassword },
    });
  } catch (e) {
    if (e instanceof ApiError) throw new PasswordResetFailedError(toReason(e), e.message);
    throw e;
  }
}

function toReason(e: ApiError): PasswordResetFailReason {
  if (e.code === "PASSWORD_RESET_TOKEN_INVALID") return "tokenExpired";
  if (e.code === "INVALID_INPUT") return "invalidPassword";
  return "other";
}
