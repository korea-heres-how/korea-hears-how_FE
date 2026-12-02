import { ApiError, sendRequest } from "../client";
import { adminRequest } from "./client";
import type { AdminLoginFailReason, AdminLoginResponse, AdminMe } from "./types";

// 관리자 로그인 실패 오류. reason으로 어떤 안내를 띄울지 고른다.
export class AdminLoginFailedError extends Error {
  reason: AdminLoginFailReason;

  constructor(reason: AdminLoginFailReason, message: string) {
    super(message);
    this.name = "AdminLoginFailedError";
    this.reason = reason;
  }
}

function toReason(e: ApiError): AdminLoginFailReason {
  if (e.status === 401) return "wrong";
  if (e.status === 400) return "invalid";
  if (e.status === 429) return "tooMany";
  if (e.code === "NETWORK_ERROR") return "network";
  return "server";
}

// POST /api/admin/auth/login (토큰 없이 호출한다)
export async function adminLogin(loginId: string, password: string): Promise<AdminLoginResponse> {
  try {
    const data = await sendRequest<AdminLoginResponse>(
      "/api/admin/auth/login",
      { method: "POST", body: { loginId, password } },
      { token: null },
    );
    return { accessToken: data.accessToken, role: data.role };
  } catch (e) {
    if (e instanceof ApiError) throw new AdminLoginFailedError(toReason(e), e.message);
    throw e;
  }
}

// POST /api/admin/auth/logout (본문 없음). 지금 쓰는 관리자 토큰만 무효로 만든다.
export async function adminLogout(): Promise<void> {
  await adminRequest("/api/admin/auth/logout", { method: "POST" });
}

// GET /api/admin/me
export function getAdminMe(): Promise<AdminMe> {
  return adminRequest<AdminMe>("/api/admin/me");
}
