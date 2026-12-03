import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { editAdminGuide, getAdminGuide, reviewAdminGuide } from "../../../api/admin/guides";
import type { AdminGuideContent, AdminGuideDetail, AdminReviewDecision } from "../../../api/admin/types";
import { ApiError } from "../../../api/client";
import AdminButton from "../components/AdminButton";
import AdminIcon from "../components/AdminIcon";
import Card from "../components/Card";
import LoadState from "../components/LoadState";
import Notice from "../components/Notice";
import TextArea from "../components/TextArea";
import { useAdminOutlet } from "../layout/outletContext";
import { useRemote } from "../useRemote";
import { isContentValid } from "./detail/content";
import GuideContent from "./detail/GuideContent";
import GuideHeader from "./detail/GuideHeader";
import { COMMENT_MAX } from "./detail/limits";
import ReviewChecklist from "./detail/ReviewChecklist";
import ReviewHistory from "./detail/ReviewHistory";
import ReviewPanel from "./detail/ReviewPanel";
import { guideErrorText } from "./guideError";

// 주소의 번호가 이상하면 요청하지 않는다.
async function loadGuide(id: number | null) {
  if (id === null) throw new ApiError(404, "INVALID_GUIDE_ID", "가이드를 찾을 수 없어요.");
  return getAdminGuide(id);
}

// 가이드 상세·검수
export default function GuideDetailPage() {
  const { guideId = "" } = useParams();
  const id = /^[1-9]\d*$/.test(guideId) ? Number(guideId) : null;
  const location = useLocation();
  const navigate = useNavigate();
  const { data, error, loading, reload } = useRemote(loadGuide, id);
  // 저장 결과 안내. 그 가이드를 보고 있을 때만 보인다.
  const [notice, setNotice] = useState<{ guideId: number; text: string } | null>(null);
  const guide = loading ? undefined : data;
  // 목록에서 들어왔으면 목록의 필터·페이지를 그대로 되돌린다.
  const listSearch = (location.state as { listSearch?: string } | null)?.listSearch ?? "";

  // 저장·검수에 성공하면 서버에 저장된 내용을 다시 불러온다. (다음 요청에 쓸 rowVersion도 새로 받는다)
  const handleDone = (nextId: number, text: string) => {
    setNotice({ guideId: nextId, text });
    if (nextId === id) reload();
    else navigate(`/admin/guides/${nextId}`, { state: location.state });
  };

  return (
    <div className="flex flex-col gap-[16px]">
      <nav aria-label="현재 위치" className="flex items-center gap-[6px] text-[11.5px] leading-[18px]">
        <Link
          to={`/admin/guides${listSearch}`}
          className="flex items-center gap-[6px] text-[#2B2118]/45 hover:text-[#2B2118]"
        >
          <AdminIcon name="arrowLeft" size={13} />
          가이드 검수
        </Link>
        {guide && (
          <>
            <AdminIcon name="chevronRight" size={13} className="text-[#2B2118]/45" />
            <span className="text-[#2B2118]/70">{guide.placeName || guide.placeId}</span>
          </>
        )}
      </nav>
      {notice?.guideId === id && notice && <Notice>{notice.text}</Notice>}
      {guide ? (
        // 다른 가이드로 바뀌거나 다시 불러오면 편집·검수 입력을 새로 시작한다.
        <GuideDetailBody
          key={guide.guideId}
          guide={guide}
          onStart={() => setNotice(null)}
          onDone={handleDone}
          onReload={reload}
        />
      ) : (
        <LoadState error={error} onRetry={reload} />
      )}
    </div>
  );
}

type GuideDetailBodyProps = {
  guide: AdminGuideDetail;
  onStart: () => void; // 새 편집·검수를 시작함
  onDone: (guideId: number, text: string) => void;
  onReload: () => void;
};

function GuideDetailBody({ guide, onStart, onDone, onReload }: GuideDetailBodyProps) {
  const { role } = useAdminOutlet();
  // 편집 중인 내용. 편집 중이 아니면 null
  const [draft, setDraft] = useState<AdminGuideContent | null>(null);
  const [memo, setMemo] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState("");

  const canSave =
    !!draft && !busy && isContentValid(draft) && JSON.stringify(draft) !== JSON.stringify(guide.content);

  const startEdit = () => {
    onStart();
    setFailed("");
    setDraft(guide.content);
    setMemo("");
  };

  const cancelEdit = () => {
    setFailed("");
    setDraft(null);
  };

  // 실패하면 입력한 내용을 그대로 두고 안내만 보여준다.
  const run = async (action: string, request: () => Promise<{ guideId: number; text: string }>) => {
    onStart();
    setFailed("");
    setBusy(true);
    try {
      const done = await request();
      onDone(done.guideId, done.text);
    } catch (e) {
      setFailed(guideErrorText(e, action));
    } finally {
      setBusy(false);
    }
  };

  // 서버 규칙: 반려본을 고치면 다시 검수 대기, 승인본을 고치면 새 버전이 검수 대기로 생긴다.
  const saveEdit = () => {
    if (!draft || !canSave) return;
    void run("저장", async () => {
      const saved = await editAdminGuide(guide.guideId, {
        rowVersion: guide.rowVersion,
        content: draft,
        comment: memo.trim() || "내용 수정",
      });
      const isNew = saved.guideId !== guide.guideId;
      return {
        guideId: saved.guideId,
        text: isNew ? "편집한 내용을 새 버전으로 저장했어요." : "편집한 내용을 저장했어요.",
      };
    });
  };

  const submitReview = (decision: AdminReviewDecision, comment: string) => {
    const label = decision === "APPROVE" ? "승인" : "반려";
    void run(label, async () => {
      await reviewAdminGuide(guide.guideId, {
        rowVersion: guide.rowVersion,
        decision,
        comment: comment || "검수 승인", // 반려는 의견이 항상 있다.
      });
      return { guideId: guide.guideId, text: `가이드를 ${label}했어요.` };
    });
  };

  return (
    <>
      <GuideHeader
        guide={guide}
        actions={
          draft ? (
            <>
              <AdminButton icon="close" label="취소" disabled={busy} onClick={cancelEdit} />
              <AdminButton
                icon="check"
                label={busy ? "저장 중…" : "편집 저장"}
                variant="dark"
                disabled={!canSave}
                onClick={saveEdit}
              />
            </>
          ) : (
            <AdminButton icon="edit" label="내용 편집" disabled={busy} onClick={startEdit} />
          )
        }
      />

      {failed && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-[10px] rounded-[10px] bg-[#B4453A]/10 px-[16px] py-[10px]"
        >
          <p className="text-[12px] leading-[18px] text-[#B4453A]">{failed}</p>
          <AdminButton
            icon="sync"
            label={draft ? "편집을 버리고 최신 내용 불러오기" : "최신 내용 불러오기"}
            onClick={onReload}
          />
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-[20px] xl:grid-cols-[minmax(0,1fr)_366px]">
        {/* 저장하는 동안에는 입력할 수 없다. */}
        <fieldset disabled={busy} className="flex min-w-0 flex-col gap-[16px]">
          {draft && (
            <Card title="수정 메모" description={editHint(guide)}>
              <div className="p-[20px]">
                <TextArea
                  label="무엇을 왜 고쳤는지 (선택)"
                  value={memo}
                  onChange={setMemo}
                  rows={2}
                  maxLength={COMMENT_MAX}
                  placeholder="예: 휴무 안내를 공식 기준으로 수정"
                />
              </div>
            </Card>
          )}
          <GuideContent content={draft ?? guide.content} onChange={draft ? setDraft : undefined} />
        </fieldset>
        <div className="flex min-w-0 flex-col gap-[16px]">
          <ReviewPanel guide={guide} role={role} editing={!!draft} busy={busy} onSubmit={submitReview} />
          <ReviewChecklist />
          <ReviewHistory guideId={guide.guideId} />
        </div>
      </div>
    </>
  );
}

function editHint(guide: AdminGuideDetail) {
  if (guide.reviewStatus === "APPROVED") return "저장하면 새 버전이 검수 대기로 만들어집니다.";
  if (guide.reviewStatus === "REJECTED") return "저장하면 다시 검수 대기가 됩니다.";
  return "저장하면 검수 이력에 함께 남습니다.";
}
