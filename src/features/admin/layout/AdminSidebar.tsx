import { useState } from "react";
import { Link, useLocation } from "react-router";
import type { AdminRole } from "../../../api/admin/types";
import { useAdminAuth } from "../auth/adminAuth";
import AdminIcon from "../components/AdminIcon";
import { ADMIN_MENU, type AdminMenuItem, findMenu } from "./menu";

const GROUPS: AdminMenuItem["group"][] = ["검수 운영", "시스템"];
const ROLE_LABEL: Record<AdminRole, string> = { SUPER_ADMIN: "최고 관리자", REVIEWER: "검수자" };

type AdminSidebarProps = {
  role: AdminRole;
  loginId: string;
  // 모바일에서 메뉴를 고르면 서랍을 닫는다.
  onNavigate: () => void;
};

export default function AdminSidebar({ role, loginId, onNavigate }: AdminSidebarProps) {
  const { pathname } = useLocation();
  const { signOut } = useAdminAuth();
  const [accountOpen, setAccountOpen] = useState(false);
  const current = findMenu(pathname);

  return (
    <div className="flex h-full flex-col bg-[#2B2118] text-[#F1E6D2]">
      <div className="flex h-[68px] shrink-0 items-center gap-[8px] border-b border-[#F1E6D2]/10 px-[20px]">
        <span className="relative flex size-[36px] items-center justify-center rounded-[10px] bg-[#F1E6D2] text-[#E07A5F]">
          <AdminIcon name="compass" size={17} />
          <span className="absolute -top-[2px] -right-[2px] size-[10px] rounded-full border border-[#2B2118] bg-[#A9BBA0]" />
        </span>
        <div>
          <p className="font-admin-serif text-[16px] leading-[20px] font-semibold">여기서는?</p>
          <p className="text-[9px] leading-[13px] tracking-[0.14em] text-[#F1E6D2]/75">ADMIN CONSOLE</p>
        </div>
      </div>

      <nav aria-label="관리자 메뉴" className="flex-1 overflow-y-auto px-[12px] pt-[24px] pb-[16px]">
        <p className="px-[4px] pb-[8px] text-[10.5px] tracking-[0.18em] text-[#F1E6D2]/40">KOREA, HERE'S HOW</p>
        {GROUPS.map((group) => {
          const items = ADMIN_MENU.filter((m) => m.group === group && m.roles.includes(role));
          if (items.length === 0) return null;
          return (
            <div key={group} className="pb-[8px]">
              <p className="px-[12px] pb-[8px] text-[10.5px] leading-[16px] tracking-[0.08em] text-[#F1E6D2]/35">{group}</p>
              <ul className="flex flex-col gap-[4px]">
                {items.map((item) => {
                  const active = item.path === current.path;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={onNavigate}
                        aria-current={active ? "page" : undefined}
                        className={`flex h-[52px] items-center gap-[12px] rounded-[12px] px-[12px] ${active ? "bg-[#F1E6D2]/10" : "hover:bg-[#F1E6D2]/5"}`}
                      >
                        <span
                          className={`flex size-[28px] items-center justify-center rounded-[8px] ${active ? "bg-[#E07A5F]" : "bg-[#F1E6D2]/10 text-[#F1E6D2]/60"}`}
                        >
                          <AdminIcon name={item.icon} />
                        </span>
                        <span className="flex-1">
                          <span className={`block text-[13.5px] leading-[17px] font-medium ${active ? "" : "text-[#F1E6D2]/60"}`}>
                            {item.label}
                          </span>
                          <span className="block text-[10.5px] leading-[15px] text-[#F1E6D2]/35">{item.sub}</span>
                        </span>
                        {active && <span className="size-[6px] rounded-full bg-[#E07A5F]" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-[#F1E6D2]/10 px-[12px] py-[16px]">
        {accountOpen && (
          <button
            type="button"
            onClick={signOut}
            className="mb-[8px] flex h-[38px] w-full items-center gap-[10px] rounded-[10px] bg-[#F1E6D2]/10 px-[14px] text-[12px] hover:bg-[#F1E6D2]/15"
          >
            <AdminIcon name="logout" size={14} />
            로그아웃
          </button>
        )}
        <div className="flex items-center gap-[10px] px-[8px]">
          <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#E07A5F]/20 text-[#E07A5F]">
            <AdminIcon name="shield" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] leading-[18px] font-semibold text-[#F1E6D2]/90">{loginId || "관리자"}</p>
            <p className="text-[10.5px] leading-[16px] text-[#F1E6D2]/45">
              {ROLE_LABEL[role]} · {role}
            </p>
          </div>
          <button
            type="button"
            aria-label="계정 메뉴"
            aria-expanded={accountOpen}
            onClick={() => setAccountOpen((prev) => !prev)}
            className="flex size-[28px] shrink-0 items-center justify-center rounded-[8px] text-[#F1E6D2]/50 hover:bg-[#F1E6D2]/10"
          >
            <AdminIcon name="more" size={16} />
          </button>
        </div>
        <Link
          to="/"
          className="mt-[16px] flex items-center gap-[9px] px-[12px] text-[11.5px] leading-[20px] text-[#F1E6D2]/45 hover:text-[#F1E6D2]"
        >
          <AdminIcon name="arrowLeft" size={13} />
          사용자 앱으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
