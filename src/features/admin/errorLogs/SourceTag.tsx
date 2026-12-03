// 오류가 난 곳 (GUIDE_GENERATION 등)
export default function SourceTag({ source }: { source: string }) {
  return (
    <span className="inline-flex h-[19px] max-w-full items-center rounded-[6px] bg-[#2B2118]/5 px-[7px] font-mono text-[10px] text-[#2B2118]/55">
      <span className="truncate">{source}</span>
    </span>
  );
}
