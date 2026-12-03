import { useState } from "react";

type InitialAvatarProps = {
  name: string;
  imageUrl?: string | null;
  size?: number;
};

// 프로필 사진. 사진이 없거나 못 불러오면 이름 첫 글자를 보여준다.
// 띄어쓰기가 있는 이름은 두 글자(Ethan Parker → EP), 아니면 한 글자(박서준 → 박)
export default function InitialAvatar({ name, imageUrl, size = 32 }: InitialAvatarProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  if (imageUrl && imageUrl !== failedUrl) {
    return (
      <img
        src={imageUrl}
        alt=""
        onError={() => setFailedUrl(imageUrl)}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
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
