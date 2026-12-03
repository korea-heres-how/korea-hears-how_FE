import { useState } from "react";
import { mockGenerations } from "../../../api/mocks/admin";
import AdminButton from "../components/AdminButton";
import DataTable from "../components/DataTable";
import FilterTabs from "../components/FilterTabs";
import ListPanel from "../components/ListPanel";
import Notice from "../components/Notice";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import StatCard from "../components/StatCard";
import StatGrid from "../components/StatGrid";
import { formatSeconds } from "../format";
import { useAdminOutlet } from "../layout/outletContext";
import type { GenerationStatus } from "../types";
import { useListParams } from "../useListParams";
import { averageSuccessSeconds } from "./duration";
import { GENERATION_COLUMNS } from "./generationColumns";
import NewGenerationForm from "./NewGenerationForm";
import RecentDrafts from "./RecentDrafts";

const PAGE_SIZE = 8;
const RECENT_COUNT = 4;

const STATUS_TABS: { value: "ALL" | GenerationStatus; label: string }[] = [
  { value: "ALL", label: "전체" },
  { value: "SUCCESS", label: "성공" },
  { value: "FAILED", label: "실패" },
  { value: "REQUESTED", label: "진행 중" },
];

// AI 생성 이력. (지금은 예시 데이터)
export default function GenerationListPage() {
  const { role, loginId } = useAdminOutlet();
  const { getOption, setFilter, setPage, paginate } = useListParams();
  const [generations, setGenerations] = useState(mockGenerations);
  const [notice, setNotice] = useState("");

  const status = getOption("status", STATUS_TABS);
  const filtered = generations.filter((g) => status === "ALL" || g.status === status);
  const { page, rows } = paginate(filtered, PAGE_SIZE);

  const successes = generations.filter((g) => g.status === "SUCCESS");
  const failedCount = generations.filter((g) => g.status === "FAILED").length;
  const average = averageSuccessSeconds(generations);

  // API 연동 전이라 화면 안에서만 "진행 중" 줄을 더한다.
  const requestGeneration = (placeId: string, language: string) => {
    setNotice("");
    // 서버 규칙: 같은 장소·언어가 진행 중이면 409
    const inProgress = generations.some(
      (g) => g.placeId === placeId && g.language === language && g.status === "REQUESTED",
    );
    if (inProgress) return "같은 장소·언어의 초안이 이미 생성 중이에요.";

    setGenerations([
      {
        id: Date.now(),
        placeName: generations.find((g) => g.placeId === placeId)?.placeName ?? placeId,
        placeId,
        language,
        status: "REQUESTED",
        guideId: null,
        startedAt: new Date().toISOString(),
        completedAt: null,
        requesterName: loginId || "관리자",
        errorCode: null,
        errorMessage: null,
      },
      ...generations,
    ]);
    setFilter("status", "ALL"); // 새 줄이 보이도록 전체 1페이지로 간다.
    setNotice("생성 요청을 화면에 반영했어요. (API 연동 전이라 실제로 생성되지 않아요)");
    return "";
  };

  return (
    <div className="flex flex-col gap-[16px]">
      <div className="pb-[8px]">
        <PageHeader
          title="AI 생성 이력"
          description="장소별 초안 생성 기록과 실패 원인을 확인합니다. 생성된 초안은 자동으로 검수 대기에 쌓입니다."
          // 새로고침 동작은 API를 연동할 때 넣는다.
          actions={<AdminButton icon="sync" label="새로고침" />}
        />
      </div>

      <StatGrid>
        <StatCard label="전체 생성" value={`${generations.length}건`} hint="최근 100건 기준" icon="sparkles" tone="beige" />
        <StatCard label="성공" value={`${successes.length}건`} hint="초안이 정상 생성됨" icon="check" tone="green" />
        <StatCard label="실패" value={`${failedCount}건`} hint="재시도가 필요한 항목" icon="closeCircle" tone="red" />
        <StatCard
          label="평균 소요"
          value={average === null ? "–" : formatSeconds(average)}
          hint="성공한 생성 기준"
          icon="timer"
          tone="orange"
        />
      </StatGrid>

      {notice && <Notice>{notice}</Notice>}

      <div className="grid grid-cols-1 items-start gap-[16px] xl:grid-cols-[minmax(0,1fr)_366px]">
        <ListPanel
          filters={
            <FilterTabs
              label="생성 결과"
              tabs={STATUS_TABS}
              value={status}
              onChange={(value) => setFilter("status", value)}
            />
          }
          controls={<span className="text-[10.5px] text-[#2B2118]/35">{filtered.length}건</span>}
          footer={<Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={setPage} />}
        >
          <DataTable
            caption="AI 생성 이력"
            columns={GENERATION_COLUMNS}
            rows={rows}
            getKey={(g) => g.id}
            emptyText="조건에 맞는 생성 이력이 없어요."
            minWidth={700}
          />
        </ListPanel>
        <div className="flex min-w-0 flex-col gap-[16px]">
          {role === "SUPER_ADMIN" && <NewGenerationForm onSubmit={requestGeneration} />}
          <RecentDrafts generations={successes.filter((g) => g.guideId !== null).slice(0, RECENT_COUNT)} />
        </div>
      </div>
    </div>
  );
}
