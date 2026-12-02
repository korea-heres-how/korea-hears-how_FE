import type { AdminRole } from "../../../api/admin/types";
import AdminIcon from "../components/AdminIcon";

type AdminTopbarProps = {
  title: string;
  role: AdminRole;
  onOpenMenu: () => void;
};

// 화면 위에 고정된 경로 표시 줄. 모바일에서는 메뉴 버튼이 생긴다.
export default function AdminTopbar({ title, role, onOpenMenu }: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-[68px] items-center gap-[12px] border-b border-[#2B2118]/10 bg-[#FBF6EA]/90 px-[16px] backdrop-blur-[8px] md:px-[28px]">
      <button
        type="button"
        aria-label="메뉴 열기"
        onClick={onOpenMenu}
        className="flex size-[36px] items-center justify-center rounded-[10px] border border-[#2B2118]/10 text-[#2B2118]/70 lg:hidden"
      >
        <AdminIcon name="menu" size={18} />
      </button>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-[4px] text-[10.5px] leading-[16px] text-[#2B2118]/45">
          관리자
          <AdminIcon name="chevronRight" size={12} />
          {title}
        </p>
        <p className="truncate text-[15px] leading-[21px] font-semibold text-[#2B2118]">{title}</p>
      </div>
      <span className="hidden h-[34px] items-center gap-[8px] rounded-full border border-[#2B2118]/10 px-[14px] text-[11.5px] font-medium text-[#2B2118]/65 md:flex">
        <AdminIcon name="shield" size={14} />
        {role}
      </span>
    </header>
  );
}
