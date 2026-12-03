import { Link } from "react-router";
import type { AdminGeneration } from "../../../api/admin/types";
import AdminIcon from "../components/AdminIcon";
import LoadState from "../components/LoadState";
import { GUIDE_LANGUAGE } from "../labels";

type RecentDraftsProps = {
  generations?: AdminGeneration[]; // 아직 못 불러왔으면 없음
  placeName: (g: AdminGeneration) => string | undefined;
  error?: unknown;
  onRetry: () => void;
};

// 최근 성공한 초안. 누르면 그 가이드의 상세로 간다.
export default function RecentDrafts({ generations, placeName, error, onRetry }: RecentDraftsProps) {
  return (
    <section className="rounded-[16px] border border-[#2B2118]/10 bg-[#F7EEDF] p-[20px]">
      <h2 className="text-[12.5px] leading-[19px] font-semibold text-[#2B2118]">최근 성공한 초안</h2>
      {!generations ? (
        <LoadState error={error} onRetry={onRetry} />
      ) : generations.length === 0 ? (
        <p className="pt-[10px] text-[11.5px] text-[#2B2118]/45">성공한 초안이 없어요.</p>
      ) : (
        <ul className="flex flex-col gap-[8px] pt-[12px]">
          {generations.map((g) => (
            <li key={g.generationId}>
              <Link
                to={`/admin/guides/${g.guideId}`}
                className="flex h-[38px] items-center justify-between gap-[8px] rounded-[9px] bg-white px-[12px] text-[11.5px] font-medium text-[#2B2118]/70 hover:text-[#2B2118]"
              >
                <span className="truncate">
                  {placeName(g) ?? g.placeId} · {GUIDE_LANGUAGE[g.language] ?? g.language}
                </span>
                <AdminIcon name="chevronRight" size={13} className="text-[#2B2118]/30" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
