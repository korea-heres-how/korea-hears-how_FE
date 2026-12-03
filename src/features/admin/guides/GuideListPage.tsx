import { mockGuides } from "../../../api/mocks/admin";
import AdminButton from "../components/AdminButton";
import DataTable from "../components/DataTable";
import FilterTabs from "../components/FilterTabs";
import ListPanel from "../components/ListPanel";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import SearchInput from "../components/SearchInput";
import SelectBox from "../components/SelectBox";
import type { GuideStatus } from "../types";
import { useListParams } from "../useListParams";
import { GUIDE_COLUMNS } from "./guideColumns";

const PAGE_SIZE = 7;

type StatusFilter = "ALL" | GuideStatus;
const STATUS_TABS: { value: StatusFilter; label: string }[] = [
  { value: "ALL", label: "전체" },
  { value: "PENDING", label: "검수 대기" },
  { value: "APPROVED", label: "승인" },
  { value: "REJECTED", label: "반려" },
];

const LANGUAGE_OPTIONS = [
  { value: "ALL", label: "모든 언어" },
  { value: "한국어", label: "한국어" },
  { value: "English", label: "English" },
];

// 가이드 검수 목록. (지금은 예시 데이터)
export default function GuideListPage() {
  const { getText, getOption, setFilter, setPage, paginate } = useListParams();
  const status = getOption("status", STATUS_TABS);
  const language = getOption("language", LANGUAGE_OPTIONS);
  const query = getText("q");

  const keyword = query.trim().toLowerCase();
  const filtered = mockGuides.filter(
    (g) =>
      (status === "ALL" || g.status === status) &&
      (language === "ALL" || g.language === language) &&
      [g.placeName, g.placeId, g.editorName].some((text) => text.toLowerCase().includes(keyword)),
  );
  const { page, rows } = paginate(filtered, PAGE_SIZE);

  return (
    <div className="flex flex-col gap-[24px]">
      <PageHeader
        title="가이드 검수"
        description="AI가 만든 초안을 읽고 내용을 다듬은 뒤 승인하거나 반려합니다. 반려할 때는 이유를 남겨주세요."
        actions={
          <>
            {/* 새로고침 동작은 API를 연동할 때 넣는다. */}
            <AdminButton icon="sync" label="새로고침" />
            <AdminButton icon="sparkles" label="AI 생성 이력" variant="dark" to="/admin/generations" />
          </>
        }
      />

      <div>
        <ListPanel
          filters={
            <FilterTabs
              label="검수 상태"
              tabs={STATUS_TABS.map((tab) => ({
                ...tab,
                count: tab.value === "ALL" ? mockGuides.length : mockGuides.filter((g) => g.status === tab.value).length,
              }))}
              value={status}
              onChange={(value) => setFilter("status", value)}
            />
          }
          controls={
            <>
              <SearchInput
                value={query}
                onChange={(value) => setFilter("q", value)}
                placeholder="장소명, 장소 ID, 담당자 검색"
              />
              <SelectBox
                label="언어"
                options={LANGUAGE_OPTIONS}
                value={language}
                onChange={(value) => setFilter("language", value)}
              />
            </>
          }
          footer={<Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={setPage} />}
        >
          <DataTable
            caption="가이드 검수 목록"
            columns={GUIDE_COLUMNS}
            rows={rows}
            getKey={(g) => g.id}
            emptyText="조건에 맞는 가이드가 없어요."
          />
        </ListPanel>
        <p className="pt-[16px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
          상태별 개수는 현재 불러온 목록 기준입니다.
        </p>
      </div>
    </div>
  );
}
