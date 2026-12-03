import AdminIcon from "../components/AdminIcon";

// 도움됐어요 / 개선 필요
export default function ReactionTag({ helpful }: { helpful: boolean }) {
  return (
    <span
      className={`inline-flex h-[19px] shrink-0 items-center gap-[4px] rounded-full px-[8px] text-[10px] font-medium ${
        helpful ? "bg-[#4E9179]/10 text-[#4E9179]" : "bg-[#B4453A]/10 text-[#B4453A]"
      }`}
    >
      <AdminIcon name={helpful ? "thumbUp" : "thumbDown"} size={10} />
      {helpful ? "도움됐어요" : "개선 필요"}
    </span>
  );
}
