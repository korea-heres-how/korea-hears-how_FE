import { Navigate, Route, Routes } from "react-router";
import AdminAuthProvider from "./auth/AdminAuthProvider";
import AdminLoginPage from "./auth/AdminLoginPage";
import RequireAdmin from "./auth/RequireAdmin";
import ErrorLogListPage from "./errorLogs/ErrorLogListPage";
import FeedbackListPage from "./feedbacks/FeedbackListPage";
import GenerationListPage from "./generations/GenerationListPage";
import GuideDetailPage from "./guides/GuideDetailPage";
import GuideListPage from "./guides/GuideListPage";
import AdminLayout from "./layout/AdminLayout";
import OverviewPage from "./overview/OverviewPage";
import PlaceSyncPage from "./places/PlaceSyncPage";
import UserListPage from "./users/UserListPage";

// 관리자 화면 전체. App.tsx에서 lazy로 불러온다.
export default function AdminApp() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        {/* 여기 안의 화면은 관리자로 로그인해야 들어갈 수 있다. */}
        <Route element={<RequireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<OverviewPage />} />
            <Route path="/admin/guides" element={<GuideListPage />} />
            <Route path="/admin/guides/:guideId" element={<GuideDetailPage />} />
            <Route path="/admin/generations" element={<GenerationListPage />} />
            <Route path="/admin/feedbacks" element={<FeedbackListPage />} />
            <Route path="/admin/users" element={<UserListPage />} />
            <Route path="/admin/error-logs" element={<ErrorLogListPage />} />
            <Route path="/admin/places" element={<PlaceSyncPage />} />
          </Route>
          <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </AdminAuthProvider>
  );
}
