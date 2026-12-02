import { type RequestOptions, sendRequest } from "../client";

// 관리자 API 전용 클라이언트. 사용자 토큰은 절대 붙이지 않고 관리자 토큰만 붙인다.
let adminToken: string | null = null;
let onAdminUnauthorized: (() => void) | null = null;

export function setAdminToken(token: string | null) {
  adminToken = token;
}

// 관리자 토큰이 만료돼 401이 오면 부를 함수 (AdminAuthProvider가 등록한다)
export function setAdminUnauthorizedHandler(handler: (() => void) | null) {
  onAdminUnauthorized = handler;
}

export function adminRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = adminToken;
  return sendRequest<T>(path, options, {
    token,
    onUnauthorized: () => {
      // 이미 로그아웃했거나 다시 로그인한 뒤에 늦게 온 401은 무시한다.
      if (token === adminToken) onAdminUnauthorized?.();
    },
  });
}
