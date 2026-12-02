import type { Tone } from "../types";
import AdminIcon from "./AdminIcon";
import type { IconName } from "./icons";

const TONES: Record<Tone, string> = {
  orange: "bg-[#E07A5F]/10 text-[#E07A5F]",
  green: "bg-[#4E9179]/10 text-[#4E9179]",
  red: "bg-[#B4453A]/10 text-[#B4453A]",
  beige: "bg-[#F1E6D2] text-[#2B2118]/55",
  gray: "bg-[#2B2118]/5 text-[#2B2118]/55",
};

type IconBoxProps = {
  icon: IconName;
  tone: Tone;
  size?: 28 | 32 | 36;
};

// 둥근 네모 안의 아이콘
export default function IconBox({ icon, tone, size = 32 }: IconBoxProps) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-[8px] ${TONES[tone]}`}
      style={{ width: size, height: size }}
    >
      <AdminIcon name={icon} size={size / 2} />
    </span>
  );
}
