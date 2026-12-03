import { getAdminGuideReviews } from "../../../../api/admin/guides";
import Card from "../../components/Card";
import LoadState from "../../components/LoadState";
import { formatDateTime } from "../../format";
import { REVIEW_ACTION } from "../../labels";
import { useRemote } from "../../useRemote";

const DOT = { green: "bg-[#4E9179]", red: "bg-[#B4453A]", beige: "bg-[#E07A5F]", gray: "bg-[#2B2118]/40", orange: "bg-[#E07A5F]" };

// 검수 이력 타임라인 (최신이 위, 최근 20건)
export default function ReviewHistory({ guideId }: { guideId: number }) {
  const { data, error, reload } = useRemote(getAdminGuideReviews, guideId);
  const records = data?.items;
  return (
    <Card title="검수 이력" aside={data && `${data.totalElements}건`}>
      {!records ? (
        <LoadState error={error} onRetry={reload} />
      ) : records.length === 0 ? (
        <p className="px-[20px] py-[24px] text-[12px] text-[#2B2118]/45">아직 검수 이력이 없어요.</p>
      ) : (
        <ol className="p-[20px]">
          {records.map((r, index) => (
            <li key={r.reviewId} className="relative pb-[20px] pl-[24px] last:pb-0">
              {index < records.length - 1 && (
                <span className="absolute top-[10px] bottom-[-5px] left-[5px] w-px bg-[#2B2118]/10" />
              )}
              <span className={`absolute top-[4px] left-0 size-[10px] rounded-full ${DOT[REVIEW_ACTION[r.decision].tone]}`} />
              <p className="text-[11.5px] leading-[18px] font-medium text-[#2B2118]/80">
                {REVIEW_ACTION[r.decision].label}
                <span className="pl-[8px] text-[10.5px] font-normal text-[#2B2118]/40">v{r.guideVersion}</span>
              </p>
              {r.comment && (
                <p className="pt-[2px] text-[11px] leading-[18px] whitespace-pre-wrap break-words text-[#2B2118]/55">{r.comment}</p>
              )}
              <p className="pt-[3px] text-[10px] leading-[16px] text-[#2B2118]/35">
                {r.adminId != null && `관리자 #${r.adminId} · `}
                {formatDateTime(r.reviewedAt)}
              </p>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}
