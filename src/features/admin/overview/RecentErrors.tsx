import Badge from "../components/Badge";
import Card from "../components/Card";
import CardList from "../components/CardList";
import { formatRelative } from "../format";
import { ERROR_SEVERITY } from "../labels";
import type { ErrorLogSummary } from "../types";

export default function RecentErrors({ errors }: { errors: ErrorLogSummary[] }) {
  return (
    <Card title="최근 오류" link={{ label: "로그", to: "/admin/error-logs" }} className="lg:col-span-2 xl:col-span-1">
      <CardList
        items={errors}
        getKey={(e) => e.id}
        emptyText="최근 오류가 없어요."
        renderItem={(e) => {
          const { label, tone, icon } = ERROR_SEVERITY[e.severity];
          return (
            <div className="px-[20px] py-[12px]">
              <div className="flex items-center justify-between">
                <Badge tone={tone} icon={icon}>
                  {label}
                </Badge>
                <span className="text-[10.5px] text-[#2B2118]/35">{formatRelative(e.occurredAt)}</span>
              </div>
              <p className="pt-[8px] font-mono text-[10.5px] leading-[18px] font-semibold break-all text-[#2B2118]/70">
                {e.code}
              </p>
              <p className="text-[11px] leading-[18px] text-[#2B2118]/45">{e.message}</p>
            </div>
          );
        }}
      />
    </Card>
  );
}
