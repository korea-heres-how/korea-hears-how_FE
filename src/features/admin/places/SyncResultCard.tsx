import type { AdminPlaceSyncResult } from "../../../api/admin/types";
import AdminIcon from "../components/AdminIcon";
import Badge from "../components/Badge";
import Card from "../components/Card";
import CardList from "../components/CardList";
import type { IconName } from "../components/icons";
import { formatDateTime, formatSeconds } from "../format";
import { SYNC_ITEM_STATUS, SYNC_OUTCOME } from "../labels";

export type SyncState =
  | { step: "idle" }
  | { step: "running"; count: number }
  | { step: "done"; result: AdminPlaceSyncResult }
  | { step: "failed"; message: string };

// 동기화 실행 결과. 실행 전·실행 중·요청 실패도 여기에 보여준다.
export default function SyncResultCard({ state }: { state: SyncState }) {
  return (
    <Card title="실행 결과" aside={state.step === "done" ? `${state.result.requestedCount}곳` : undefined}>
      <div aria-live="polite">
        {state.step === "idle" && (
          <Message
            icon="sync"
            title="아직 실행하지 않았습니다"
            text="장소 ID를 입력하고 동기화를 실행하면 항목별 결과가 여기에 표시됩니다."
          />
        )}
        {state.step === "running" && (
          <Message icon="timer" title={`${state.count}곳을 동기화하고 있습니다`} text="끝날 때까지 이 화면을 열어두세요." />
        )}
        {state.step === "failed" && <Message icon="alarm" title="동기화하지 못했습니다" text={state.message} isError />}
        {state.step === "done" && <Result result={state.result} />}
      </div>
    </Card>
  );
}

type MessageProps = { icon: IconName; title: string; text: string; isError?: boolean };

function Message({ icon, title, text, isError }: MessageProps) {
  return (
    <div className="flex flex-col items-center px-[20px] py-[64px] text-center">
      <span
        className={`flex size-[48px] items-center justify-center rounded-full border ${
          isError
            ? "border-[#B4453A]/20 bg-[#B4453A]/10 text-[#B4453A]"
            : "border-[#2B2118]/10 bg-[#FBF6EA]/60 text-[#2B2118]/35"
        }`}
      >
        <AdminIcon name={icon} size={20} />
      </span>
      <p className="pt-[16px] text-[14px] leading-[21px] font-medium text-[#2B2118]/85">{title}</p>
      <p className="pt-[6px] text-[12px] leading-[19px] text-[#2B2118]/50">{text}</p>
    </div>
  );
}

function Result({ result }: { result: AdminPlaceSyncResult }) {
  const outcome = SYNC_OUTCOME[result.outcome];
  const seconds = (new Date(result.completedAt).getTime() - new Date(result.startedAt).getTime()) / 1000;
  const counts = [
    { label: "추가", value: result.createdCount },
    { label: "갱신", value: result.updatedCount },
    { label: "변경 없음", value: result.unchangedCount },
    { label: "실패", value: result.failedCount },
  ];

  return (
    <>
      <div className="border-b border-[#2B2118]/10 p-[20px]">
        <div className="flex flex-wrap items-center justify-between gap-[8px]">
          <Badge tone={outcome.tone}>{outcome.label}</Badge>
          <span className="text-[10.5px] text-[#2B2118]/40">
            {formatDateTime(result.completedAt)} · {formatSeconds(seconds)}
          </span>
        </div>
        <dl className="grid grid-cols-4 gap-[8px] pt-[14px]">
          {counts.map((count) => (
            <div key={count.label} className="rounded-[9px] bg-[#FBF6EA] px-[10px] py-[8px]">
              <dt className="text-[10.5px] leading-[16px] text-[#2B2118]/45">{count.label}</dt>
              <dd className="text-[15px] leading-[22px] font-semibold text-[#2B2118]">{count.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <CardList
        items={result.items}
        getKey={(item) => item.placeId}
        emptyText="항목별 결과가 없어요."
        renderItem={(item) => {
          const status = SYNC_ITEM_STATUS[item.status];
          return (
            <div className="flex items-center justify-between gap-[12px] px-[20px] py-[12px]">
              <div className="min-w-0">
                <p className="font-mono text-[11.5px] leading-[18px] break-all text-[#2B2118]/75">{item.placeId}</p>
                {item.errorCode && (
                  <p className="font-mono text-[10.5px] leading-[16px] break-all text-[#B4453A]">{item.errorCode}</p>
                )}
              </div>
              <Badge tone={status.tone}>{status.label}</Badge>
            </div>
          );
        }}
      />
    </>
  );
}
