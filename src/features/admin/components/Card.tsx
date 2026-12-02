import type { ReactNode } from "react";
import { Link } from "react-router";
import AdminIcon from "./AdminIcon";

type CardProps = {
  title: string;
  description?: string;
  // 제목 오른쪽 "전체 보기 >" 링크
  link?: { label: string; to: string };
  // 제목 왼쪽 요소 (섹션 번호 등)
  leading?: ReactNode;
  // 제목 오른쪽 작은 글 (81자, 2건)
  aside?: string;
  className?: string;
  children: ReactNode;
};

// 제목 줄이 있는 흰 카드
export default function Card({ title, description, link, leading, aside, className = "", children }: CardProps) {
  return (
    <section className={`overflow-hidden rounded-[16px] border border-[#2B2118]/10 bg-white ${className}`}>
      <header className="flex items-center justify-between gap-[12px] border-b border-[#2B2118]/10 px-[20px] py-[16px]">
        {leading}
        <div className="min-w-0 flex-1">
          <h2 className="text-[13.5px] leading-[20px] font-semibold text-[#2B2118]">{title}</h2>
          {description && <p className="text-[11px] leading-[18px] text-[#2B2118]/45">{description}</p>}
        </div>
        {aside && <span className="shrink-0 text-[10.5px] text-[#2B2118]/35">{aside}</span>}
        {link && (
          <Link
            to={link.to}
            className="flex shrink-0 items-center gap-[4px] text-[11.5px] font-medium text-[#2B2118]/55 hover:text-[#2B2118]"
          >
            {link.label}
            <AdminIcon name="chevronRight" size={13} />
          </Link>
        )}
      </header>
      {children}
    </section>
  );
}
