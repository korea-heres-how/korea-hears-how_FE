import { Navigate, Route, Routes } from "react-router";
import AdminAuthProvider from "./auth/AdminAuthProvider";
import AdminLoginPage from "./auth/AdminLoginPage";
import RequireAdmin from "./auth/RequireAdmin";
import AdminHomePage from "./AdminHomePage";

// 관리자 화면 전체. App.tsx에서 lazy로 불러온다.
export default function AdminApp() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        {/* 여기 안의 화면은 관리자로 로그인해야 들어갈 수 있다. */}
        <Route element={<RequireAdmin />}>
          <Route path="/admin" element={<AdminHomePage />} />
          <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </AdminAuthProvider>
  );
}
