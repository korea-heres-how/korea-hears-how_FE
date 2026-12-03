import { getAdminGuideCounts, getAdminGuides } from "../../../api/admin/guides";
import type { AdminGuideLanguage, AdminGuideListParams, AdminGuideStatus } from "../../../api/admin/types";
import AdminButton from "../components/AdminButton";
import DataTable from "../components/DataTable";
import FilterTabs from "../components/FilterTabs";
import ListPanel from "../components/ListPanel";
import LoadState from "../components/LoadState";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import SearchInput from "../components/SearchInput";
import SelectBox from "../components/SelectBox";
import { loadPage } from "../loadPage";
import { isPlaceId } from "../placeId";
import { useDebounced } from "../useDebounced";
import { useListParams } from "../useListParams";
import { useRemote } from "../useRemote";
import { GUIDE_COLUMNS } from "./guideColumns";

const PAGE_SIZE = 7;

const STATUS_TABS: { value: "ALL" | AdminGuideStatus; label: string }[] = [
  { value: "ALL", label: "전체" },
  { value: "PENDING", label: "검수 대기" },
  { value: "APPROVED", label: "승인" },
  { value: "REJECTED", label: "반려" },
];

const LANGUAGE_OPTIONS: { value: "ALL" | AdminGuideLanguage; label: string }[] = [
  { value: "ALL", label: "모든 언어" },
  { value: "ko", label: "한국어" },
  { value: "en", label: "English" },
];

const loadGuides = (params: AdminGuideListParams) => loadPage(getAdminGuides, params);
const loadCounts = () => getAdminGuideCounts();

// 가이드 검수 목록 (최근 수정 순)
export default function GuideListPage() {
  const { getText, getOption, getPage, setFilter, setPage } = useListParams();
  const status = getOption("status", STATUS_TABS);
  const language = getOption("language", LANGUAGE_OPTIONS);
  const query = getText("q");

  // 서버는 장소 ID 전체가 맞는 것만 찾는다. 숫자만 넣어도 된다.
  const keyword = useDebounced(query.trim());
  const placeId = /^\d+$/.test(keyword) ? `kto-ko-${keyword}` : keyword;
  const searchable = placeId === "" || isPlaceId(placeId);

  const list = useRemote(loadGuides, {
    page: getPage(),
    pageSize: PAGE_SIZE,
    status: status === "ALL" ? undefined : status,
    language: language === "ALL" ? undefined : language,
    placeId: placeId !== "" && searchable ? placeId : undefined,
    sort: "updatedAt" as const,
    direction: "DESC" as const,
  });
  const counts = useRemote(loadCounts, null);

  return (
    <div className="flex flex-col gap-[24px]">
      <PageHeader
        title="가이드 검수"
        description="AI가 만든 초안을 읽고 내용을 다듬은 뒤 승인하거나 반려합니다. 반려할 때는 이유를 남겨주세요."
        actions={
          <>
            <AdminButton
              icon="sync"
              label="새로고침"
              disabled={list.loading}
              onClick={() => {
                list.reload();
                counts.reload();
              }}
            />
            <AdminButton icon="sparkles" label="AI 생성 이력" variant="dark" to="/admin/generations" />
          </>
        }
      />

      <div>
        <ListPanel
          filters={
            <FilterTabs
              label="검수 상태"
              tabs={STATUS_TABS.map((tab) => ({ ...tab, count: counts.data?.[tab.value] }))}
              value={status}
              onChange={(value) => setFilter("status", value)}
            />
          }
          controls={
            <>
              <SearchInput
                value={query}
                onChange={(value) => setFilter("q", value)}
                placeholder="장소 ID 검색 (kto-ko-숫자)"
                maxLength={37}
              />
              <SelectBox
                label="언어"
                options={LANGUAGE_OPTIONS}
                value={language}
                onChange={(value) => setFilter("language", value)}
              />
            </>
          }
          footer={
            <Pagination
              page={list.data?.page ?? 1}
              pageSize={PAGE_SIZE}
              total={searchable ? (list.data?.totalElements ?? 0) : 0}
              onChange={setPage}
            />
          }
        >
          {!searchable ? (
            <p role="status" className="px-[20px] py-[64px] text-center text-[12px] text-[#2B2118]/45">
              장소 ID 전체를 입력해주세요. (예: kto-ko-126508 또는 126508)
            </p>
          ) : list.data ? (
            <div aria-busy={list.loading} className={list.loading ? "opacity-50" : ""}>
              <DataTable
                caption="가이드 검수 목록"
                columns={GUIDE_COLUMNS}
                rows={list.data.items}
                getKey={(g) => g.guideId}
                emptyText="조건에 맞는 가이드가 없어요."
              />
            </div>
          ) : (
            <LoadState error={list.error} onRetry={list.reload} />
          )}
        </ListPanel>
        <p className="pt-[16px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
          상태별 개수는 전체 가이드 기준입니다.
        </p>
      </div>
    </div>
  );
}
