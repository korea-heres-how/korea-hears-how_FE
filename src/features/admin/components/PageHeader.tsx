import type { ReactNode } from "react";

type PageHeaderProps = {
  // 제목 위 작은 글 (개요의 날짜)
  eyebrow?: string;
  title: string;
  description: string;
  // 개요만 lg (제목이 조금 더 크다)
  size?: "md" | "lg";
  // 오른쪽 버튼들
  actions?: ReactNode;
};

// 화면 맨 위 큰 제목 + 설명 + 버튼
export default function PageHeader({ eyebrow, title, description, size = "md", actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-[16px] md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && <p className="pb-[8px] text-[11.5px] leading-[17px] text-[#2B2118]/45">{eyebrow}</p>}
        <h1
          className={`font-admin-serif text-[26px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#2B2118] ${size === "lg" ? "md:text-[30px]" : "md:text-[27px]"}`}
        >
          {title}
        </h1>
        <p className="pt-[6px] text-[12.5px] leading-[19px] text-[#2B2118]/55">{description}</p>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-[8px]">{actions}</div>}
    </div>
  );
}
