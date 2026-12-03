import { useState } from "react";
import { getAdminErrorLogs, getAdminErrorLogsForSearch, getAdminErrorLogSummary } from "../../../api/admin/errorLogs";
import {
  ADMIN_ERROR_SOURCES,
  type AdminErrorLog,
  type AdminErrorLogListParams,
  type AdminErrorSource,
} from "../../../api/admin/types";
import AdminButton from "../components/AdminButton";
import DataTable from "../components/DataTable";
import FilterTabs from "../components/FilterTabs";
import ListPanel from "../components/ListPanel";
import LoadState from "../components/LoadState";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import SearchInput from "../components/SearchInput";
import StatCard from "../components/StatCard";
import StatGrid from "../components/StatGrid";
import { loadPage } from "../loadPage";
import { useListParams } from "../useListParams";
import { useRemote } from "../useRemote";
import { errorLogColumns } from "./errorLogColumns";
import ErrorLogDrawer from "./ErrorLogDrawer";
import { todayCountText, topErrorCode } from "./summary";

const PAGE_SIZE = 6;
const CODE_MAX = 60;

const SOURCE_TABS: { value: "ALL" | AdminErrorSource; label: string }[] = [
  { value: "ALL", label: "전체" },
  ...ADMIN_ERROR_SOURCES.map((source) => ({ value: source, label: source })),
];

const loadLogs = (params: AdminErrorLogListParams) => loadPage(getAdminErrorLogs, params);
// 검색 중이 아니면 요청하지 않는다.
const loadForSearch = async (params: { searching: boolean; source?: AdminErrorSource }) =>
  params.searching ? getAdminErrorLogsForSearch(params.source) : null;
const loadSummary = () => getAdminErrorLogSummary();

// 오류 로그 목록 (SUPER_ADMIN 전용)
export default function ErrorLogListPage() {
  const { getText, getOption, getPage, setFilter, setPage, paginate } = useListParams();
  const [selected, setSelected] = useState<AdminErrorLog | null>(null);

  const source = getOption("source", SOURCE_TABS);
  const query = getText("q");
  const keyword = query.trim().toUpperCase();
  const searching = keyword !== "";
  const sourceParam = source === "ALL" ? undefined : source;

  const list = useRemote(loadLogs, { page: getPage(), pageSize: PAGE_SIZE, source: sourceParam });
  const search = useRemote(loadForSearch, { searching, source: sourceParam });
  const current = searching ? search : list;

  // 검색 중이면 모아 둔 로그에서 오류 코드로 거르고, 아니면 서버가 준 페이지를 그대로 쓴다.
  const matched = search.data?.items.filter((log) => log.errorCode.toUpperCase().includes(keyword));
  const view = searching
    ? matched && { ...paginate(matched, PAGE_SIZE), total: matched.length }
    : list.data && { page: list.data.page, rows: list.data.items, total: list.data.totalElements };
  const { data: summary, reload: reloadSummary } = useRemote(loadSummary, null);
  const top = summary && topErrorCode(summary.recent);

  return (
    <div className="flex flex-col gap-[16px]">
      <div className="pb-[8px]">
        <PageHeader
          title="오류 로그"
          description="서버에서 수집된 오류를 확인합니다. 민감정보는 정제된 상태로 기록됩니다."
          actions={
            <AdminButton
              icon="sync"
              label="새로고침"
              disabled={current.loading}
              onClick={() => {
                list.reload();
                search.reload();
                reloadSummary();
              }}
            />
          }
        />
      </div>

      <StatGrid>
        <StatCard
          label="전체 오류"
          value={summary ? `${summary.total}건` : "–"}
          hint="전체 기간 기준"
          icon="bug"
          tone="red"
        />
        <StatCard
          label="오늘 발생"
          value={summary ? todayCountText(summary.recent, summary.total) : "–"}
          hint="오늘 0시부터"
          icon="clock"
          tone="orange"
        />
        <StatCard
          label="가장 많은 오류 코드"
          value={top ? top.code : "–"}
          hint={top ? `${top.count}건 · 최근 100건 기준` : "최근 100건 기준"}
          icon="repeat"
          tone="beige"
          smallValue={!!top}
        />
      </StatGrid>

      <div>
        <ListPanel
          filters={
            <FilterTabs
              label="소스"
              tabs={SOURCE_TABS.map((tab) => ({
                ...tab,
                count: tab.value === "ALL" ? summary?.total : summary?.bySource[tab.value],
              }))}
              value={source}
              onChange={(value) => setFilter("source", value)}
            />
          }
          controls={
            <SearchInput
              value={query}
              onChange={(value) => setFilter("q", value)}
              placeholder="오류 코드 검색"
              maxLength={CODE_MAX}
            />
          }
          footer={
            <Pagination
              page={view?.page ?? 1}
              pageSize={PAGE_SIZE}
              total={view?.total ?? 0}
              onChange={setPage}
            />
          }
        >
          {view ? (
            <div aria-busy={current.loading} className={current.loading ? "opacity-50" : ""}>
              <DataTable
                caption="오류 로그"
                columns={errorLogColumns(setSelected)}
                rows={view.rows}
                getKey={(e) => e.errorLogId}
                emptyText="조건에 맞는 오류 로그가 없어요."
                minWidth={1000}
              />
            </div>
          ) : (
            <LoadState error={current.error} onRetry={current.reload} />
          )}
        </ListPanel>
        <p className="pt-[16px] text-[10.5px] leading-[16px] text-[#2B2118]/35">SUPER_ADMIN 전용 화면입니다. 오류 코드 검색은 최근 500건 안에서 찾습니다.</p>
      </div>

      {selected && <ErrorLogDrawer log={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
