import { getAdminErrorLogs } from "../../../api/admin/errorLogs";
import { getAdminFeedbacks } from "../../../api/admin/feedbacks";
import { getAdminGenerations } from "../../../api/admin/generations";
import { getAdminGuideCounts, getAdminGuides } from "../../../api/admin/guides";
import AdminButton from "../components/AdminButton";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatGrid from "../components/StatGrid";
import { todayCountText } from "../errorLogs/summary";
import { formatToday } from "../format";
import { useAdminOutlet } from "../layout/outletContext";
import { useRemote } from "../useRemote";
import PendingGuides from "./PendingGuides";
import QuickLinks from "./QuickLinks";
import RecentErrors from "./RecentErrors";
import RecentFeedbacks from "./RecentFeedbacks";
import RecentGenerations from "./RecentGenerations";

// 각 영역에 보여줄 최대 개수
const PREVIEW_COUNT = 4;

// 최근 생성 이력 몇 건
const loadGenerations = () => getAdminGenerations({ page: 1, pageSize: PREVIEW_COUNT });

// 오래 기다린 검수 대기 가이드 몇 건과 상태별 가이드 수
async function loadGuides() {
  const [pending, counts] = await Promise.all([
    getAdminGuides({ page: 1, pageSize: PREVIEW_COUNT, status: "PENDING", sort: "createdAt", direction: "ASC" }),
    getAdminGuideCounts(),
  ]);
  return { pending: pending.items, counts };
}

// 최근 피드백 몇 건과 전체·부정 피드백 수
async function loadFeedbacks() {
  const [recent, negative] = await Promise.all([
    getAdminFeedbacks({ page: 1, pageSize: PREVIEW_COUNT }),
    getAdminFeedbacks({ page: 1, pageSize: 1, helpful: false }),
  ]);
  return { items: recent.items, total: recent.totalElements, negative: negative.totalElements };
}

// 최근 오류 100건. 볼 수 없는 권한이면 요청하지 않는다.
async function loadErrorLogs(canSee: boolean) {
  return canSee ? getAdminErrorLogs({ page: 1, pageSize: 100 }) : null;
}

// 개요: 다른 탭의 내용을 모아 보여주는 관리자 첫 화면.
export default function OverviewPage() {
  const { role, loginId } = useAdminOutlet();
  // 오류 로그는 SUPER_ADMIN만 볼 수 있다.
  const canSeeErrors = role === "SUPER_ADMIN";

  const guides = useRemote(loadGuides, null);
  const counts = guides.data?.counts;
  const generations = useRemote(loadGenerations, null);
  const feedbacks = useRemote(loadFeedbacks, null);
  const errorLogs = useRemote(loadErrorLogs, canSeeErrors);
  const todayErrors = errorLogs.data && todayCountText(errorLogs.data.items, errorLogs.data.totalElements);

  return (
    <div className="flex flex-col gap-[24px]">
      <PageHeader
        size="lg"
        eyebrow={formatToday()}
        title={`안녕하세요, ${loginId || "관리자"}님`}
        description={`검수 대기 ${counts ? `${counts.PENDING}건` : "–"}${todayErrors ? `, 오늘 오류 ${todayErrors}` : ""}이 있습니다.`}
        actions={
          <>
            <AdminButton
              icon="sync"
              label="새로고침"
              disabled={guides.loading || generations.loading || feedbacks.loading || errorLogs.loading}
              onClick={() => {
                guides.reload();
                generations.reload();
                feedbacks.reload();
                errorLogs.reload();
              }}
            />
            <AdminButton icon="guide" label="검수 대기 열기" variant="dark" to="/admin/guides?status=PENDING" />
          </>
        }
      />

      <div>
        <StatGrid>
          <StatCard label="검수 대기" value={counts ? `${counts.PENDING}건` : "–"} hint={counts ? `전체 ${counts.ALL}건 중 미검수` : "가이드 전체 기준"} icon="clock" tone="orange" />
          <StatCard label="검수 완료" value={counts ? `${counts.APPROVED + counts.REJECTED}건` : "–"} hint={counts ? `승인 ${counts.APPROVED} · 반려 ${counts.REJECTED}` : "가이드 전체 기준"} icon="checkCircle" tone="green" />
          <StatCard
            label="부정 피드백"
            value={feedbacks.data ? `${feedbacks.data.negative}건` : "–"}
            hint={feedbacks.data ? `전체 ${feedbacks.data.total}건 중` : "피드백 전체 기준"}
            icon="feedback"
            tone="beige"
          />
          {canSeeErrors && (
            <StatCard
              label="오늘 오류 로그"
              value={todayErrors ?? "–"}
              hint={errorLogs.data ? `전체 ${errorLogs.data.totalElements}건 중` : "오늘 0시부터"}
              icon="bug"
              tone="red"
            />
          )}
        </StatGrid>
        <p className="px-[4px] pt-[12px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
          이 화면은 제공된 목록 API(가이드·생성 이력·사용자·피드백·오류 로그)의 응답만으로 계산합니다. 별도 집계 API는
          사용하지 않으며, 숫자는 현재 불러온 목록 범위를 기준으로 표시됩니다.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-2 xl:grid-cols-3">
        <PendingGuides
          guides={guides.data?.pending}
          error={guides.error}
          onRetry={guides.reload}
          className={`lg:col-span-2 ${canSeeErrors ? "" : "xl:col-span-3"}`}
        />
        {canSeeErrors && (
          <RecentErrors
            errors={errorLogs.data?.items.slice(0, PREVIEW_COUNT)}
            error={errorLogs.error}
            onRetry={errorLogs.reload}
          />
        )}
        <RecentGenerations
          generations={generations.data?.items}
          error={generations.error}
          onRetry={generations.reload}
        />
        <RecentFeedbacks feedbacks={feedbacks.data?.items} error={feedbacks.error} onRetry={feedbacks.reload} />
        <QuickLinks role={role} pendingCount={counts?.PENDING} />
      </div>
    </div>
  );
}
