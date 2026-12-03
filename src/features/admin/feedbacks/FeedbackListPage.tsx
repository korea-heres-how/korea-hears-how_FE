import { getAdminFeedbacks, getAdminFeedbackSummary } from "../../../api/admin/feedbacks";
import type { AdminFeedbackListParams, AdminFeedbackType } from "../../../api/admin/types";
import CardList from "../components/CardList";
import FilterTabs from "../components/FilterTabs";
import ListPanel from "../components/ListPanel";
import LoadState from "../components/LoadState";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import SelectBox from "../components/SelectBox";
import StatCard from "../components/StatCard";
import StatGrid from "../components/StatGrid";
import { FEEDBACK_REASON } from "../labels";
import { loadPage } from "../loadPage";
import { useListParams } from "../useListParams";
import { useRemote } from "../useRemote";
import FeedbackItem from "./FeedbackItem";
import { topReason } from "./summary";

const PAGE_SIZE = 6;

const TYPE_TABS: { value: "ALL" | AdminFeedbackType; label: string }[] = [
  { value: "ALL", label: "전체" },
  { value: "GUIDE", label: "가이드" },
  { value: "AI_CHAT", label: "챗봇" },
  { value: "SIGN_SCAN", label: "안내문" },
];

const REACTION_OPTIONS: { value: "ALL" | "GOOD" | "BAD"; label: string }[] = [
  { value: "ALL", label: "반응 전체" },
  { value: "GOOD", label: "도움됐어요" },
  { value: "BAD", label: "개선 필요" },
];

const loadFeedbacks = (params: AdminFeedbackListParams) => loadPage(getAdminFeedbacks, params);
const loadSummary = () => getAdminFeedbackSummary();

// 피드백 목록
export default function FeedbackListPage() {
  const { getOption, getPage, setFilter, setPage } = useListParams();
  const type = getOption("type", TYPE_TABS);
  const reaction = getOption("reaction", REACTION_OPTIONS);

  const list = useRemote(loadFeedbacks, {
    page: getPage(),
    pageSize: PAGE_SIZE,
    feedbackType: type === "ALL" ? undefined : type,
    helpful: reaction === "ALL" ? undefined : reaction === "GOOD",
  });
  const summary = useRemote(loadSummary, null).data;
  const total = summary?.byType.ALL ?? 0;
  const top = summary && topReason(summary.recentReasonTags);

  return (
    <div className="flex flex-col gap-[16px]">
      <div className="pb-[8px]">
        <PageHeader
          title="피드백"
          description="가이드·챗봇·안내문에 남겨진 반응을 한곳에서 확인합니다. 사유 태그는 입력 순서가 유지됩니다."
        />
      </div>

      <StatGrid>
        <StatCard label="전체 피드백" value={summary ? `${total}건` : "–"} hint="전체 기간 기준" icon="feedback" tone="beige" />
        <StatCard
          label="도움됐어요"
          value={total === 0 ? "–" : `${Math.round(((summary?.good ?? 0) / total) * 100)}%`}
          hint="긍정 응답 비율"
          icon="thumbUp"
          tone="green"
        />
        <StatCard
          label="개선 필요"
          value={summary ? `${summary.bad}건` : "–"}
          hint="부정 응답"
          icon="thumbDown"
          tone="red"
        />
        <StatCard
          label="가장 많은 사유"
          value={top ? (FEEDBACK_REASON[top.tag] ?? top.tag) : "–"}
          hint={top ? `${top.count}건 · 최근 부정 100건 기준` : summary ? "남겨진 사유 없음" : "최근 부정 100건 기준"}
          icon="tag"
          tone="orange"
        />
      </StatGrid>

      <div>
        <ListPanel
          filters={
            <FilterTabs
              label="피드백 종류"
              tabs={TYPE_TABS.map((tab) => ({ ...tab, count: summary?.byType[tab.value] }))}
              value={type}
              onChange={(value) => setFilter("type", value)}
            />
          }
          controls={
            <SelectBox
              label="반응"
              options={REACTION_OPTIONS}
              value={reaction}
              onChange={(value) => setFilter("reaction", value)}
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
              <CardList
                items={list.data.items}
                getKey={(f) => `${f.feedbackType}-${f.feedbackId}`}
                emptyText="조건에 맞는 피드백이 없어요."
                renderItem={(f) => <FeedbackItem feedback={f} />}
              />
            </div>
          ) : (
            <LoadState error={list.error} onRetry={list.reload} />
          )}
        </ListPanel>
        <p className="pt-[16px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
          사유 태그는 최대 4개까지 순서대로 저장됩니다.
        </p>
      </div>
    </div>
  );
}
