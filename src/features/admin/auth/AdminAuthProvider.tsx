import { type ReactNode, useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { adminLogin, adminLogout } from "../../../api/admin/auth";
import { setAdminToken, setAdminUnauthorizedHandler } from "../../../api/admin/client";
import type { AdminLoginResponse } from "../../../api/admin/types";
import { AdminAuthContext } from "./adminAuth";

// 사용자 로그인 정보("auth")와 다른 이름으로 sessionStorage에 둔다.
const TOKEN_KEY = "adminAccessToken";
const ROLE_KEY = "adminRole";

function loadAdmin(): AdminLoginResponse | null {
  try {
    const accessToken = sessionStorage.getItem(TOKEN_KEY);
    const role = sessionStorage.getItem(ROLE_KEY);
    if (!accessToken || (role !== "SUPER_ADMIN" && role !== "REVIEWER")) return null;
    setAdminToken(accessToken);
    return { accessToken, role };
  } catch {
    return null;
  }
}

export default function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminLoginResponse | null>(loadAdmin);
  const [expired, setExpired] = useState(false);
  const clearExpired = useCallback(() => setExpired(false), []);

  const login = useCallback(async (loginId: string, password: string) => {
    const result = await adminLogin(loginId, password);
    setAdminToken(result.accessToken);
    try {
      sessionStorage.setItem(TOKEN_KEY, result.accessToken);
      sessionStorage.setItem(ROLE_KEY, result.role);
    } catch {
      // 저장이 막힌 환경에서는 새로고침 전까지만 로그인이 유지된다.
    }
    setExpired(false);
    setAdmin(result);
  }, []);

  const clear = useCallback(() => {
    setAdminToken(null);
    try {
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(ROLE_KEY);
    } catch {
      // 저장이 막힌 환경이면 지울 것도 없다.
    }
    setAdmin(null);
  }, []);

  // 서버 요청이 실패해도 앱에서는 로그아웃된다.
  const signOut = useCallback(() => {
    const request = adminLogout(); // 토큰은 요청을 보내는 순간 실리므로 바로 지워도 된다.
    clear();
    request.catch((e) => console.warn("[admin] 서버 로그아웃 실패 (앱에서는 로그아웃됨)", e));
  }, [clear]);

  // 401이 오면 관리자만 로그아웃한다. 자식 화면의 첫 요청보다 먼저 등록되도록 layout effect를 쓴다.
  useLayoutEffect(() => {
    setAdminUnauthorizedHandler(() => {
      clear();
      setExpired(true);
    });
    return () => setAdminUnauthorizedHandler(null);
  }, [clear]);

  // 뒤로 가기를 하면 브라우저가 로그아웃 전 화면을 메모리째 되살리기도 한다(bfcache).
  // 저장된 토큰이 이 화면의 토큰과 다르면(로그아웃·다른 계정) 화면을 감추고 새로 불러온다.
  const shownToken = admin?.accessToken;
  useEffect(() => {
    if (!shownToken) return;
    const onPageShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      try {
        if (sessionStorage.getItem(TOKEN_KEY) === shownToken) return;
      } catch {
        return; // 저장이 막힌 환경에서는 비교할 수 없다.
      }
      document.documentElement.style.visibility = "hidden";
      window.location.reload();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [shownToken]);

  const value = useMemo(
    () => ({ admin, expired, clearExpired, login, signOut }),
    [admin, expired, clearExpired, login, signOut],
  );
  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}
