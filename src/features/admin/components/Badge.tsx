import type { ReactNode } from "react";
import type { Tone } from "../types";
import AdminIcon from "./AdminIcon";
import type { IconName } from "./icons";

const TONES: Record<Tone, { box: string; dot: string }> = {
  orange: { box: "bg-[#E07A5F]/10 text-[#E07A5F]", dot: "bg-[#E07A5F]" },
  green: { box: "bg-[#4E9179]/10 text-[#4E9179]", dot: "bg-[#4E9179]" },
  red: { box: "bg-[#B4453A]/10 text-[#B4453A]", dot: "bg-[#B4453A]" },
  beige: { box: "bg-[#E7DCC6]/70 text-[#2B2118]/70", dot: "bg-[#E07A5F]" },
  gray: { box: "bg-[#DAD4C6]/50 text-[#2B2118]/55", dot: "bg-[#2B2118]/40" },
};

type BadgeProps = {
  tone: Tone;
  // 아이콘을 주면 점 대신 아이콘이 나온다. (오류 심각도)
  icon?: IconName;
  children: ReactNode;
};

// 상태 배지: 검수 대기 / 성공 / 심각 …
export default function Badge({ tone, icon, children }: BadgeProps) {
  const { box, dot } = TONES[tone];
  return (
    <span
      className={`inline-flex h-[25px] shrink-0 items-center gap-[7px] rounded-full px-[10px] text-[11px] font-medium whitespace-nowrap ${box}`}
    >
      {icon ? <AdminIcon name={icon} size={12} /> : <span className={`size-[6px] rounded-full ${dot}`} />}
      {children}
    </span>
  );
}
