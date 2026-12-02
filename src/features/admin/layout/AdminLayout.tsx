import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { getAdminMe } from "../../../api/admin/auth";
import type { AdminMe } from "../../../api/admin/types";
import { useAdminAuth } from "../auth/adminAuth";
import AdminIcon from "../components/AdminIcon";
import type { AdminOutletContext } from "./outletContext";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import { findMenu } from "./menu";

// 관리자 화면 공통 틀: 왼쪽 사이드바(모바일은 서랍) + 위쪽 경로 줄 + 내용
export default function AdminLayout() {
  const { admin } = useAdminAuth();
  const { pathname } = useLocation();
  const [me, setMe] = useState<AdminMe | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let ignore = false;
    getAdminMe()
      .then((data) => {
        if (!ignore) setMe(data);
      })
      .catch((e) => console.warn("[admin] 관리자 정보를 불러오지 못함", e));
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  if (!admin) return null; // RequireAdmin 안쪽이라 실제로는 항상 있다.
  const role = me?.role ?? admin.role;
  const loginId = me?.loginId ?? "";
  const menu = findMenu(pathname);

  // 권한이 없는 메뉴의 주소로 바로 들어오면 개요로 보낸다.
  if (!menu.roles.includes(role)) return <Navigate to="/admin" replace />;

  const sidebar = <AdminSidebar role={role} loginId={loginId} onNavigate={closeMenu} />;

  return (
    <div className="min-h-svh bg-[#FBF6EA] lg:pl-[248px]">
      {/* 관리자 제목 글꼴. 사용자 앱에서는 내려받지 않는다. */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600&display=swap"
      />

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] lg:block">{sidebar}</aside>

      {menuOpen && (
        <div role="dialog" aria-modal="true" aria-label="관리자 메뉴" className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="메뉴 닫기"
            onClick={closeMenu}
            className="absolute inset-0 bg-[#2B2118]/40"
          />
          <div className="absolute inset-y-0 left-0 w-[248px]">{sidebar}</div>
          <button
            type="button"
            aria-label="메뉴 닫기"
            onClick={closeMenu}
            className="absolute top-[16px] left-[260px] flex size-[36px] items-center justify-center rounded-[10px] bg-white text-[#2B2118]"
          >
            <AdminIcon name="close" size={18} />
          </button>
        </div>
      )}

      <AdminTopbar title={menu.label} role={role} onOpenMenu={() => setMenuOpen(true)} />
      <main className="px-[16px] py-[24px] md:px-[28px] md:py-[32px]">
        <Outlet context={{ role, loginId } satisfies AdminOutletContext} />
      </main>
    </div>
  );
}
