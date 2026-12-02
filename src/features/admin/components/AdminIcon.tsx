import { ICON_PATHS, type IconName } from "./icons";

type AdminIconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

export default function AdminIcon({ name, size = 15, className = "" }: AdminIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "more" ? 3 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
