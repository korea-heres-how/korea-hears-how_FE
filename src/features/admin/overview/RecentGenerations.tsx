import type { AdminGeneration } from "../../../api/admin/types";
import Badge from "../components/Badge";
import Card from "../components/Card";
import CardList from "../components/CardList";
import LoadState from "../components/LoadState";
import { formatRelative } from "../format";
import { GENERATION_STATUS, GUIDE_LANGUAGE } from "../labels";
import { usePlaceNames } from "../usePlaceNames";

type RecentGenerationsProps = {
  generations?: AdminGeneration[]; // 아직 못 불러왔으면 없음
  error?: unknown;
  onRetry: () => void;
};

export default function RecentGenerations({ generations, error, onRetry }: RecentGenerationsProps) {
  const placeName = usePlaceNames(generations);
  return (
    <Card title="최근 생성 초안" description="생성 이력 응답 기준" link={{ label: "이력", to: "/admin/generations" }}>
      {generations ? (
        <CardList
          items={generations}
          getKey={(g) => g.generationId}
          emptyText="생성된 초안이 없어요."
          renderItem={(g) => (
            <div className="flex items-start justify-between gap-[12px] px-[20px] py-[12px]">
              <div className="min-w-0">
                <p className="truncate text-[12px] leading-[18px] font-medium text-[#2B2118]/80">{placeName(g) ?? g.placeId}</p>
                {placeName(g) && (
                  <p className="truncate font-mono text-[10px] leading-[18px] text-[#2B2118]/35">{g.placeId}</p>
                )}
                <p className="text-[10.5px] leading-[20px] text-[#2B2118]/35">
                  {GUIDE_LANGUAGE[g.language] ?? g.language} · {formatRelative(g.createdAt)}
                </p>
              </div>
              <Badge tone={GENERATION_STATUS[g.status].tone}>{GENERATION_STATUS[g.status].label}</Badge>
            </div>
          )}
        />
      ) : (
        <LoadState error={error} onRetry={onRetry} />
      )}
    </Card>
  );
}
