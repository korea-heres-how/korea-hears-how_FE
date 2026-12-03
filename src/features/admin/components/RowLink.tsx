import { Link, useLocation } from "react-router";
import AdminIcon from "./AdminIcon";

type RowLinkProps = {
  label: string;
  ariaLabel: string;
} & ({ to: string; onClick?: never } | { to?: never; onClick: () => void }); // 다른 화면으로 가면 to, 상세 창을 열면 onClick

const CLASS_NAME =
  "inline-flex h-[31px] items-center gap-[8px] rounded-[8px] border border-[#2B2118]/10 bg-white px-[10px] text-[11.5px] font-medium whitespace-nowrap text-[#2B2118]/65 hover:bg-[#2B2118]/5";

// 표 오른쪽 끝의 작은 버튼: 검토하기 > / 열기 > / 보기 >
export default function RowLink({ to, onClick, label, ariaLabel }: RowLinkProps) {
  const { search } = useLocation();
  const content = (
    <>
      {label}
      <AdminIcon name="chevronRight" size={12} />
    </>
  );
  if (to === undefined) {
    return (
      <button type="button" onClick={onClick} aria-label={ariaLabel} className={CLASS_NAME}>
        {content}
      </button>
    );
  }
  return (
    <Link
      to={to}
      // 상세에서 목록으로 돌아올 때 필터·페이지를 되돌리기 위한 값
      state={{ listSearch: search }}
      aria-label={ariaLabel}
      className={CLASS_NAME}
    >
      {content}
    </Link>
  );
}
