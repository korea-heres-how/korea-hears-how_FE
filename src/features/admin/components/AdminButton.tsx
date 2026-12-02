import { Link } from "react-router";
import AdminIcon from "./AdminIcon";
import type { IconName } from "./icons";

type AdminButtonProps = {
  icon: IconName;
  label: string;
  variant?: "light" | "dark";
  // to를 주면 링크, 아니면 버튼이 된다.
  to?: string;
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
};

const VARIANTS = {
  light: "border-[#2B2118]/10 bg-white text-[#2B2118]/65 hover:bg-[#2B2118]/5",
  dark: "border-[#2B2118] bg-[#2B2118] text-[#F1E6D2] hover:bg-[#2B2118]/90",
};

export default function AdminButton({
  icon,
  label,
  variant = "light",
  to,
  onClick,
  disabled,
  fullWidth,
}: AdminButtonProps) {
  const className = `flex h-[38px] items-center justify-center gap-[8px] rounded-[10px] border px-[14px] text-[12px] font-medium whitespace-nowrap disabled:cursor-default disabled:opacity-40 ${fullWidth ? "w-full" : ""} ${VARIANTS[variant]}`;
  const content = (
    <>
      <AdminIcon name={icon} size={14} />
      {label}
    </>
  );
  return to ? (
    <Link to={to} className={className}>
      {content}
    </Link>
  ) : (
    <button type="button" onClick={onClick} disabled={disabled} className={className}>
      {content}
    </button>
  );
}
