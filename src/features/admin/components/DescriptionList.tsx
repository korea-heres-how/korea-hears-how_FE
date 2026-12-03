import type { ReactNode } from "react";

// 이름 – 값 목록 (상세 창)
export default function DescriptionList({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-[#2B2118]/5">
      {items.map((item) => (
        <div key={item.label} className="flex items-start justify-between gap-[16px] py-[11px]">
          <dt className="shrink-0 text-[11.5px] leading-[18px] text-[#2B2118]/45">{item.label}</dt>
          <dd className="min-w-0 text-right text-[12px] leading-[18px] break-words text-[#2B2118]/80">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
