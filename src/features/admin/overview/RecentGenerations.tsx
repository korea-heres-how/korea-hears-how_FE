import Badge from "../components/Badge";
import Card from "../components/Card";
import CardList from "../components/CardList";
import { formatRelative } from "../format";
import { GENERATION_STATUS } from "../labels";
import type { GenerationSummary } from "../types";

export default function RecentGenerations({ generations }: { generations: GenerationSummary[] }) {
  return (
    <Card title="최근 생성 초안" description="생성 이력 응답 기준" link={{ label: "이력", to: "/admin/generations" }}>
      <CardList
        items={generations}
        getKey={(g) => g.id}
        emptyText="생성된 초안이 없어요."
        renderItem={(g) => (
          <div className="flex items-start justify-between gap-[12px] px-[20px] py-[12px]">
            <div className="min-w-0">
              <p className="truncate text-[12px] leading-[18px] font-medium text-[#2B2118]/80">{g.placeName}</p>
              <p className="truncate font-mono text-[10px] leading-[18px] text-[#2B2118]/35">{g.placeId}</p>
              <p className="text-[10.5px] leading-[20px] text-[#2B2118]/35">
                {g.language} · {formatRelative(g.startedAt)}
              </p>
            </div>
            <Badge tone={GENERATION_STATUS[g.status].tone}>{GENERATION_STATUS[g.status].label}</Badge>
          </div>
        )}
      />
    </Card>
  );
}
