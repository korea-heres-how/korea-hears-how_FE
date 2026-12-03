import { useState } from "react";
import { generateAdminGuide, getAdminGenerations, getAdminGenerationSummary } from "../../../api/admin/generations";
import type { AdminGenerationListParams, AdminGenerationStatus, AdminGuideLanguage } from "../../../api/admin/types";
import AdminButton from "../components/AdminButton";
import DataTable from "../components/DataTable";
import FilterTabs from "../components/FilterTabs";
import ListPanel from "../components/ListPanel";
import LoadState from "../components/LoadState";
import Notice from "../components/Notice";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import StatCard from "../components/StatCard";
import StatGrid from "../components/StatGrid";
import { formatSeconds } from "../format";
import { useAdminOutlet } from "../layout/outletContext";
import { loadPage } from "../loadPage";
import { useListParams } from "../useListParams";
import { usePlaceNames } from "../usePlaceNames";
import { useRemote } from "../useRemote";
import { averageSeconds } from "./duration";
import { generationColumns } from "./generationColumns";
import { generationErrorText } from "./generationError";
import NewGenerationForm from "./NewGenerationForm";
import RecentDrafts from "./RecentDrafts";

const PAGE_SIZE = 8;
const RECENT_COUNT = 4;

const STATUS_TABS: { value: "ALL" | AdminGenerationStatus; label: string }[] = [
  { value: "ALL", label: "전체" },
  { value: "SUCCESS", label: "성공" },
  { value: "FAILED", label: "실패" },
  { value: "REQUESTED", label: "진행 중" },
];

const loadGenerations = (params: AdminGenerationListParams) => loadPage(getAdminGenerations, params);
const loadSummary = () => getAdminGenerationSummary();

// AI 생성 이력 (최신순)
export default function GenerationListPage() {
  const { role } = useAdminOutlet();
  const { getOption, getPage, setFilter, setPage } = useListParams();
  const [notice, setNotice] = useState("");

  const status = getOption("status", STATUS_TABS);
  const list = useRemote(loadGenerations, {
    page: getPage(),
    pageSize: PAGE_SIZE,
    status: status === "ALL" ? undefined : status,
  });
  const summary = useRemote(loadSummary, null);
  const counts = summary.data?.counts;
  const countText = (key: "ALL" | AdminGenerationStatus) => (counts ? `${counts[key]}건` : "–");
  const average = summary.data ? averageSeconds(summary.data.recentSuccesses) : null;

  const recentDrafts = summary.data?.recentSuccesses.filter((g) => g.guideId !== null).slice(0, RECENT_COUNT);
  const placeName = usePlaceNames([...(list.data?.items ?? []), ...(recentDrafts ?? [])]);

  const reload = () => {
    list.reload();
    summary.reload();
  };

  const requestGeneration = async (placeId: string, language: AdminGuideLanguage) => {
    setNotice("");
    // 새 줄이 보이도록 전체 1페이지로 간다. 생성이 오래 걸려 끝날 때는 다른 화면일 수 있어서 먼저 옮긴다.
    setFilter("status", "ALL");
    try {
      const result = await generateAdminGuide(placeId, language);
      if (result.status === "FAILED") {
        return `초안을 생성하지 못했어요.${result.errorCode ? ` (${result.errorCode})` : ""}`;
      }
      setNotice(
        result.status === "SUCCESS"
          ? "초안을 생성했어요. 가이드 검수에서 확인할 수 있어요."
          : "초안 생성을 시작했어요. 잠시 후 새로고침해주세요.",
      );
      return "";
    } catch (e) {
      return generationErrorText(e);
    } finally {
      reload(); // 실패한 요청도 이력에 남는다.
    }
  };

  return (
    <div className="flex flex-col gap-[16px]">
      <div className="pb-[8px]">
        <PageHeader
          title="AI 생성 이력"
          description="장소별 초안 생성 기록과 실패 원인을 확인합니다. 생성된 초안은 자동으로 검수 대기에 쌓입니다."
          actions={<AdminButton icon="sync" label="새로고침" disabled={list.loading} onClick={reload} />}
        />
      </div>

      <StatGrid>
        <StatCard label="전체 생성" value={countText("ALL")} hint="전체 기간 기준" icon="sparkles" tone="beige" />
        <StatCard label="성공" value={countText("SUCCESS")} hint="초안이 정상 생성됨" icon="check" tone="green" />
        <StatCard label="실패" value={countText("FAILED")} hint="재시도가 필요한 항목" icon="closeCircle" tone="red" />
        <StatCard
          label="평균 소요"
          value={average === null ? "–" : formatSeconds(average)}
          hint="최근 성공 100건 기준"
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
              tabs={STATUS_TABS.map((tab) => ({ ...tab, count: counts?.[tab.value] }))}
              value={status}
              onChange={(value) => setFilter("status", value)}
            />
          }
          footer={
            <Pagination
              page={list.data?.page ?? 1}
              pageSize={PAGE_SIZE}
              total={list.data?.totalElements ?? 0}
              onChange={setPage}
            />
          }
        >
          {list.data ? (
            <div aria-busy={list.loading} className={list.loading ? "opacity-50" : ""}>
              <DataTable
                caption="AI 생성 이력"
                columns={generationColumns(placeName)}
                rows={list.data.items}
                getKey={(g) => g.generationId}
                emptyText="조건에 맞는 생성 이력이 없어요."
                minWidth={700}
              />
            </div>
          ) : (
            <LoadState error={list.error} onRetry={list.reload} />
          )}
        </ListPanel>
        <div className="flex min-w-0 flex-col gap-[16px]">
          {role === "SUPER_ADMIN" && <NewGenerationForm onSubmit={requestGeneration} />}
          <RecentDrafts
            generations={recentDrafts}
            placeName={placeName}
            error={summary.error}
            onRetry={summary.reload}
          />
        </div>
      </div>
    </div>
  );
}
