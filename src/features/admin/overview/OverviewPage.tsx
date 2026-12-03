import { getAdminFeedbacks } from "../../../api/admin/feedbacks";
import { mockErrorLogs, mockGenerations, mockGuides } from "../../../api/mocks/admin";
import AdminButton from "../components/AdminButton";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatGrid from "../components/StatGrid";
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

// 최근 피드백 몇 건과 전체·부정 피드백 수
async function loadFeedbacks() {
  const [recent, negative] = await Promise.all([
    getAdminFeedbacks({ page: 1, pageSize: PREVIEW_COUNT }),
    getAdminFeedbacks({ page: 1, pageSize: 1, helpful: false }),
  ]);
  return { items: recent.items, total: recent.totalElements, negative: negative.totalElements };
}

// 개요: 다른 탭의 내용을 모아 보여주는 관리자 첫 화면. (피드백 말고는 아직 예시 데이터)
export default function OverviewPage() {
  const { role, loginId } = useAdminOutlet();
  // 오류 로그는 SUPER_ADMIN만 볼 수 있다.
  const canSeeErrors = role === "SUPER_ADMIN";

  const pending = mockGuides.filter((g) => g.status === "PENDING");
  const approvedCount = mockGuides.filter((g) => g.status === "APPROVED").length;
  const rejectedCount = mockGuides.filter((g) => g.status === "REJECTED").length;
  const criticalCount = mockErrorLogs.filter((e) => e.severity === "CRITICAL").length;
  const feedbacks = useRemote(loadFeedbacks, null);

  return (
    <div className="flex flex-col gap-[24px]">
      <PageHeader
        size="lg"
        eyebrow={formatToday()}
        title={`안녕하세요, ${loginId || "관리자"}님`}
        description={`지금 불러온 목록 기준으로 검수 대기 ${pending.length}건${canSeeErrors ? `, 심각 오류 ${criticalCount}건` : ""}이 있습니다.`}
        actions={
          <>
            {/* 새로고침 동작은 API를 연동할 때 넣는다. */}
            <AdminButton icon="sync" label="새로고침" />
            <AdminButton icon="guide" label="검수 대기 열기" variant="dark" to="/admin/guides?status=PENDING" />
          </>
        }
      />

      <div>
        <StatGrid>
          <StatCard label="검수 대기" value={`${pending.length}건`} hint={`불러온 ${mockGuides.length}건 중 미검수`} icon="clock" tone="orange" />
          <StatCard label="검수 완료" value={`${approvedCount + rejectedCount}건`} hint={`승인 ${approvedCount} · 반려 ${rejectedCount}`} icon="checkCircle" tone="green" />
          <StatCard
            label="부정 피드백"
            value={feedbacks.data ? `${feedbacks.data.negative}건` : "–"}
            hint={feedbacks.data ? `전체 ${feedbacks.data.total}건 중` : "피드백 전체 기준"}
            icon="feedback"
            tone="beige"
          />
          {canSeeErrors && (
            <StatCard label="심각 오류 로그" value={`${criticalCount}건`} hint="불러온 로그 기준" icon="bug" tone="red" />
          )}
        </StatGrid>
        <p className="px-[4px] pt-[12px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
          이 화면은 제공된 목록 API(가이드·생성 이력·사용자·피드백·오류 로그)의 응답만으로 계산합니다. 별도 집계 API는
          사용하지 않으며, 숫자는 현재 불러온 목록 범위를 기준으로 표시됩니다.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-2 xl:grid-cols-3">
        <PendingGuides
          guides={pending.slice(0, PREVIEW_COUNT)}
          className={`lg:col-span-2 ${canSeeErrors ? "" : "xl:col-span-3"}`}
        />
        {canSeeErrors && <RecentErrors errors={mockErrorLogs.slice(0, PREVIEW_COUNT)} />}
        <RecentGenerations generations={mockGenerations.slice(0, PREVIEW_COUNT)} />
        <RecentFeedbacks feedbacks={feedbacks.data?.items} error={feedbacks.error} onRetry={feedbacks.reload} />
        <QuickLinks role={role} pendingCount={pending.length} />
      </div>
    </div>
  );
}
