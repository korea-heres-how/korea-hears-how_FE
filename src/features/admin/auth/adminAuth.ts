import { createContext, useContext } from "react";
import type { AdminLoginResponse } from "../../../api/admin/types";

export type AdminAuthContextValue = {
  admin: AdminLoginResponse | null;
  // 토큰이 만료돼서 로그아웃된 상태인지 (로그인 화면에서 안내를 띄운다)
  expired: boolean;
  clearExpired: () => void;
  login: (loginId: string, password: string) => Promise<void>;
  signOut: () => void;
};

export const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function useAdminAuth() {
  const value = useContext(AdminAuthContext);
  if (!value) throw new Error("useAdminAuth는 AdminAuthProvider 안에서만 쓸 수 있어요.");
  return value;
}
