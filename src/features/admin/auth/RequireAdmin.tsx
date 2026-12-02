import { Navigate, Outlet } from "react-router";
import { useAdminAuth } from "./adminAuth";

// 관리자로 로그인하지 않았으면 관리자 로그인 화면으로 보낸다.
export default function RequireAdmin() {
  const { admin } = useAdminAuth();
  return admin ? <Outlet /> : <Navigate to="/admin/login" replace />;
}
