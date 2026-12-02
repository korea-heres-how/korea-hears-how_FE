import type { ReactNode } from "react";

type ListPanelProps = {
  // 위쪽 왼쪽: 필터 탭 / 위쪽 오른쪽: 검색·선택 상자
  filters: ReactNode;
  controls?: ReactNode;
  // 아래쪽: 페이지 번호
  footer?: ReactNode;
  children: ReactNode;
};

// 목록 탭 공통 틀: 필터 줄 + 내용(테이블 등) + 페이지 번호 줄
export default function ListPanel({ filters, controls, footer, children }: ListPanelProps) {
  return (
    <section className="overflow-hidden rounded-[16px] border border-[#2B2118]/10 bg-white">
      <div className="flex flex-col gap-[12px] border-b border-[#2B2118]/10 px-[16px] py-[16px] xl:flex-row xl:items-center xl:justify-between">
        {filters}
        {controls && <div className="flex flex-col gap-[8px] md:flex-row">{controls}</div>}
      </div>
      {children}
      {footer && <div className="border-t border-[#2B2118]/10 px-[16px] py-[12px]">{footer}</div>}
    </section>
  );
}
