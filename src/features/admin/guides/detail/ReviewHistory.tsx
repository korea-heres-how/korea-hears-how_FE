import Card from "../../components/Card";
import { formatDateTime } from "../../format";
import { REVIEW_ACTION } from "../../labels";
import type { ReviewRecord } from "../../types";

const DOT = { green: "bg-[#4E9179]", red: "bg-[#B4453A]", beige: "bg-[#E07A5F]", gray: "bg-[#2B2118]/40", orange: "bg-[#E07A5F]" };

// 검수 이력 타임라인 (최신이 위)
export default function ReviewHistory({ records }: { records: ReviewRecord[] }) {
  return (
    <Card title="검수 이력" aside={`${records.length}건`}>
      {records.length === 0 ? (
        <p className="px-[20px] py-[24px] text-[12px] text-[#2B2118]/45">아직 검수 이력이 없어요.</p>
      ) : (
        <ol className="p-[20px]">
          {records.map((r, index) => (
            <li key={r.id} className="relative pb-[20px] pl-[24px] last:pb-0">
              {index < records.length - 1 && (
                <span className="absolute top-[10px] bottom-[-5px] left-[5px] w-px bg-[#2B2118]/10" />
              )}
              <span className={`absolute top-[4px] left-0 size-[10px] rounded-full ${DOT[REVIEW_ACTION[r.action].tone]}`} />
              <p className="text-[11.5px] leading-[18px] font-medium text-[#2B2118]/80">
                {REVIEW_ACTION[r.action].label}
                <span className="pl-[8px] text-[10.5px] font-normal text-[#2B2118]/40">v{r.version}</span>
              </p>
              {r.comment && (
                <p className="pt-[2px] text-[11px] leading-[18px] whitespace-pre-wrap break-words text-[#2B2118]/55">{r.comment}</p>
              )}
              <p className="pt-[3px] text-[10px] leading-[16px] text-[#2B2118]/35">
                {r.reviewerName} · {formatDateTime(r.reviewedAt)}
              </p>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}
