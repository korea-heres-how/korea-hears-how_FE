// 한국어 / English 같은 작은 언어 표시
export default function LanguageTag({ children }: { children: string }) {
  return (
    <span className="inline-flex h-[19px] shrink-0 items-center rounded-full bg-[#2B2118]/5 px-[8px] text-[10px] font-medium text-[#2B2118]/50">
      {children}
    </span>
  );
}
