import { useState } from "react";
import AdminIcon from "./AdminIcon";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  maxLength?: number;
};

export default function SearchInput({ value, onChange, placeholder, maxLength }: SearchInputProps) {
  // 입력 중인 글자. 입력 중이 아니면 null이고 value를 그대로 보여준다.
  // value가 주소(검색어)에서 오면 한 박자 늦게 바뀌어서, 그대로 묶으면 한글 조합이 끊길 수 있다.
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <div className="relative w-full md:w-[250px]">
      <AdminIcon
        name="search"
        size={14}
        className="pointer-events-none absolute top-1/2 left-[11px] -translate-y-1/2 text-[#2B2118]/35"
      />
      <input
        type="search"
        value={draft ?? value}
        onChange={(e) => {
          setDraft(e.target.value);
          onChange(e.target.value);
        }}
        onBlur={() => setDraft(null)}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-label={placeholder}
        className="h-[36px] w-full rounded-[9px] border border-[#2B2118]/10 bg-[#FBF6EA]/60 pr-[12px] pl-[36px] text-[12px] text-[#2B2118] outline-none placeholder:text-[#2B2118]/35 focus:border-[#2B2118]/40"
      />
    </div>
  );
}
