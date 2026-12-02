import type { AdminRole } from "../../../api/admin/types";
import type { IconName } from "../components/icons";

export type AdminMenuItem = {
  path: string;
  label: string;
  sub: string;
  icon: IconName;
  group: "검수 운영" | "시스템";
  // 이 메뉴를 볼 수 있는 권한. 사이드바 표시와 주소 직접 접근에 같이 쓴다.
  roles: AdminRole[];
};

const ALL: AdminRole[] = ["SUPER_ADMIN", "REVIEWER"];
const SUPER: AdminRole[] = ["SUPER_ADMIN"];

export const ADMIN_MENU: AdminMenuItem[] = [
  { path: "/admin", label: "개요", sub: "Overview", icon: "gauge", group: "검수 운영", roles: ALL },
  { path: "/admin/guides", label: "가이드 검수", sub: "Guide reviews", icon: "guide", group: "검수 운영", roles: ALL },
  { path: "/admin/generations", label: "AI 생성 이력", sub: "Generations", icon: "sparkles", group: "검수 운영", roles: ALL },
  // 피드백·관광지 동기화 권한은 백엔드 확인 전이라 임시로 정해 둔 값
  { path: "/admin/feedbacks", label: "피드백", sub: "Feedback", icon: "feedback", group: "검수 운영", roles: ALL },
  { path: "/admin/users", label: "사용자", sub: "Users", icon: "users", group: "시스템", roles: SUPER },
  { path: "/admin/error-logs", label: "오류 로그", sub: "Error logs", icon: "bug", group: "시스템", roles: SUPER },
  { path: "/admin/places", label: "관광지 동기화", sub: "Place sync", icon: "sync", group: "시스템", roles: SUPER },
];

// 지금 주소에 해당하는 메뉴 (상세 화면이면 그 목록 메뉴)
export function findMenu(pathname: string) {
  return (
    ADMIN_MENU.find((m) => m.path !== "/admin" && (pathname === m.path || pathname.startsWith(`${m.path}/`))) ??
    ADMIN_MENU[0]
  );
}
