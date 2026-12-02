import { useOutletContext } from "react-router";
import type { AdminRole } from "../../../api/admin/types";

// AdminLayout이 안쪽 화면에 넘겨주는 값
export type AdminOutletContext = {
  role: AdminRole;
  loginId: string; // 아직 불러오는 중이면 빈 문자열
};

export function useAdminOutlet() {
  return useOutletContext<AdminOutletContext>();
}
