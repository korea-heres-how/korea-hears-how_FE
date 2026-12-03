// 이름 첫 글자 동그라미. 띄어쓰기가 있는 이름은 두 글자(Ethan Parker → EP), 아니면 한 글자(박서준 → 박)
export default function InitialAvatar({ name, size = 32 }: { name: string; size?: number }) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const initials = words
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join("")
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded-full bg-[#F1E6D2] text-[11px] font-semibold text-[#2B2118]/55"
      style={{ width: size, height: size }}
    >
      {initials || "?"}
    </span>
  );
}
