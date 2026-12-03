import type { AdminErrorLog } from "../../../api/admin/types";
import Card from "../components/Card";
import CardList from "../components/CardList";
import HttpStatusBadge from "../components/HttpStatusBadge";
import LoadState from "../components/LoadState";
import { formatRelative } from "../format";

type RecentErrorsProps = {
  errors?: AdminErrorLog[]; // 아직 못 불러왔으면 없음
  error?: unknown;
  onRetry: () => void;
};

export default function RecentErrors({ errors, error, onRetry }: RecentErrorsProps) {
  return (
    <Card title="최근 오류" link={{ label: "로그", to: "/admin/error-logs" }} className="lg:col-span-2 xl:col-span-1">
      {errors ? (
        <CardList
          items={errors}
          getKey={(e) => e.errorLogId}
          emptyText="최근 오류가 없어요."
          renderItem={(e) => (
            <div className="px-[20px] py-[12px]">
              <div className="flex items-center justify-between">
                <HttpStatusBadge status={e.httpStatus} />
                <span className="text-[10.5px] text-[#2B2118]/35">{formatRelative(e.createdAt)}</span>
              </div>
              <p className="pt-[8px] font-mono text-[10.5px] leading-[18px] font-semibold break-all text-[#2B2118]/70">
                {e.errorCode}
              </p>
              <p className="text-[11px] leading-[18px] text-[#2B2118]/45">{e.summary}</p>
            </div>
          )}
        />
      ) : (
        <LoadState error={error} onRetry={onRetry} />
      )}
    </Card>
  );
}
