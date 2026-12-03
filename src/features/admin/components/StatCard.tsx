import type { Tone } from "../types";
import IconBox from "./IconBox";
import type { IconName } from "./icons";

type StatCardProps = {
  label: string;
  value: string;
  hint: string;
  icon: IconName;
  tone: Tone;
  // 오류 코드처럼 긴 값은 작게 보여준다.
  smallValue?: boolean;
};

// 숫자 요약 카드
export default function StatCard({ label, value, hint, icon, tone, smallValue }: StatCardProps) {
  return (
    <div className="rounded-[16px] border border-[#2B2118]/10 bg-white p-[20px]">
      <div className="flex items-start justify-between gap-[8px]">
        <p className="text-[12px] leading-[18px] text-[#2B2118]/55">{label}</p>
        <IconBox icon={icon} tone={tone} />
      </div>
      <p
        className={`pt-[6px] font-semibold tracking-[-0.02em] text-[#2B2118] ${
          smallValue ? "flex min-h-[45px] items-center text-[16px] leading-[20px] break-all" : "text-[26px] leading-[39px]"
        }`}
      >
        {value}
      </p>
      <p className="text-[11.5px] leading-[17px] text-[#2B2118]/45">{hint}</p>
    </div>
  );
}
