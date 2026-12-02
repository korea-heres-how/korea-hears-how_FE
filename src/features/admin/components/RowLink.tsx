import { Link, useLocation } from "react-router";
import AdminIcon from "./AdminIcon";

// 표 오른쪽 끝의 작은 버튼: 검토하기 > / 열기 >
export default function RowLink({ to, label, ariaLabel }: { to: string; label: string; ariaLabel: string }) {
  const { search } = useLocation();
  return (
    <Link
      to={to}
      // 상세에서 목록으로 돌아올 때 필터·페이지를 되돌리기 위한 값
      state={{ listSearch: search }}
      aria-label={ariaLabel}
      className="inline-flex h-[31px] items-center gap-[8px] rounded-[8px] border border-[#2B2118]/10 bg-white px-[10px] text-[11.5px] font-medium whitespace-nowrap text-[#2B2118]/65 hover:bg-[#2B2118]/5"
    >
      {label}
      <AdminIcon name="chevronRight" size={12} />
    </Link>
  );
}
