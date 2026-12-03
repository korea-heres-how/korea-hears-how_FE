import { Link } from "react-router";
import type { AdminGuideSummary } from "../../../api/admin/types";
import AdminIcon from "../components/AdminIcon";
import Badge from "../components/Badge";
import Card from "../components/Card";
import CardList from "../components/CardList";
import IconBox from "../components/IconBox";
import LanguageTag from "../components/LanguageTag";
import LoadState from "../components/LoadState";
import { formatRelative } from "../format";
import { GUIDE_LANGUAGE, GUIDE_STATUS } from "../labels";

type PendingGuidesProps = {
  guides?: AdminGuideSummary[]; // 아직 못 불러왔으면 없음
  error?: unknown;
  onRetry: () => void;
  className?: string;
};

export default function PendingGuides({ guides, error, onRetry, className }: PendingGuidesProps) {
  return (
    <Card
      title="검수 대기 가이드"
      description="오래 기다린 순서로 확인하는 것을 권장합니다."
      link={{ label: "전체 보기", to: "/admin/guides" }}
      className={className}
    >
      {guides ? (
        <CardList
          items={guides}
          getKey={(g) => g.guideId}
          emptyText="검수를 기다리는 가이드가 없어요."
          renderItem={(g) => (
            <Link
              to={`/admin/guides/${g.guideId}`}
              className="flex items-start gap-[12px] px-[20px] py-[16px] hover:bg-[#2B2118]/[0.02]"
            >
              <IconBox icon="pin" tone="beige" size={36} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-[8px]">
                  <span className="truncate text-[13px] leading-[20px] font-semibold text-[#2B2118]">{g.placeName || g.placeId}</span>
                  <LanguageTag>{GUIDE_LANGUAGE[g.language] ?? g.language}</LanguageTag>
                  {g.version > 1 && <span className="text-[10.5px] text-[#2B2118]/40">v{g.version}</span>}
                </p>
                <p className="truncate pt-[2px] text-[11.5px] leading-[18px] text-[#2B2118]/50">{g.summary}</p>
                <p className="pt-[4px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
                  {formatRelative(g.createdAt)}
                </p>
              </div>
              <span className="hidden pt-[4px] md:block">
                <Badge tone={GUIDE_STATUS[g.reviewStatus].tone}>{GUIDE_STATUS[g.reviewStatus].label}</Badge>
              </span>
              <AdminIcon name="chevronRight" className="mt-[9px] text-[#2B2118]/25" />
            </Link>
          )}
        />
      ) : (
        <LoadState error={error} onRetry={onRetry} />
      )}
    </Card>
  );
}
