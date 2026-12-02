import { useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { getMockGuideDetail } from "../../../api/mocks/admin";
import AdminButton from "../components/AdminButton";
import AdminIcon from "../components/AdminIcon";
import Card from "../components/Card";
import TextArea from "../components/TextArea";
import { useAdminOutlet } from "../layout/outletContext";
import type { GuideContentValue, GuideDetail, ReviewAction, ReviewDecision } from "../types";
import GuideContent from "./detail/GuideContent";
import GuideHeader from "./detail/GuideHeader";
import { COMMENT_MAX } from "./detail/limits";
import ReviewChecklist from "./detail/ReviewChecklist";
import ReviewHistory from "./detail/ReviewHistory";
import ReviewPanel from "./detail/ReviewPanel";

// 가이드 상세·검수. (지금은 예시 데이터)
export default function GuideDetailPage() {
  const { guideId } = useParams();
  const location = useLocation();
  const guide = getMockGuideDetail(Number(guideId));
  // 목록에서 들어왔으면 목록의 필터·페이지를 그대로 되돌린다.
  const listSearch = (location.state as { listSearch?: string } | null)?.listSearch ?? "";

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
            <span className="text-[#2B2118]/70">{guide.placeName}</span>
          </>
        )}
      </nav>
      {guide ? (
        // 다른 가이드로 바뀌면 편집·검수 입력을 새로 시작한다.
        <GuideDetailBody key={guide.id} initialGuide={guide} />
      ) : (
        <p className="py-[64px] text-center text-[13px] text-[#2B2118]/45">가이드를 찾을 수 없어요.</p>
      )}
    </div>
  );
}

function GuideDetailBody({ initialGuide }: { initialGuide: GuideDetail }) {
  const { role, loginId } = useAdminOutlet();
  const [guide, setGuide] = useState(initialGuide);
  // 편집 중인 내용. 편집 중이 아니면 null
  const [draft, setDraft] = useState<GuideContentValue | null>(null);
  const [memo, setMemo] = useState("");
  const [notice, setNotice] = useState("");

  const isValid = !!draft && !!draft.summary.trim() && draft.sections.every((s) => s.body.trim());
  const isChanged = JSON.stringify(draft) !== JSON.stringify(guide.content);

  // API 연동 전이라 화면 안에서만 바꾼다. 연동하면 서버 응답으로 바꾼다.
  const applyLocally = (changes: Partial<GuideDetail>, action: ReviewAction, comment: string) => {
    const now = new Date().toISOString();
    const name = loginId || "관리자";
    const next = { ...guide, ...changes, updatedAt: now, editorName: name };
    setGuide({
      ...next,
      history: [
        { id: Date.now(), action, version: next.version, comment, reviewerName: name, reviewedAt: now },
        ...guide.history,
      ],
    });
  };

  const startEdit = () => {
    setDraft(guide.content);
    setMemo("");
    setNotice("");
  };

  // 서버 규칙: 반려본을 고치면 다시 검수 대기, 승인본을 고치면 새 버전이 검수 대기로 생긴다.
  const saveEdit = () => {
    if (!draft || !isValid || !isChanged) return;
    const version = guide.status === "APPROVED" ? guide.version + 1 : guide.version;
    applyLocally({ content: draft, status: "PENDING", version }, "EDIT", memo.trim());
    setDraft(null);
    setNotice("수정한 내용을 화면에 반영했어요. (API 연동 전이라 서버에는 저장되지 않아요)");
  };

  const submitReview = (decision: ReviewDecision, comment: string) => {
    applyLocally({ status: decision }, decision, comment);
    setNotice(
      `${decision === "APPROVED" ? "승인" : "반려"} 결과를 화면에 반영했어요. (API 연동 전이라 서버에는 저장되지 않아요)`,
    );
  };

  return (
    <>
      <GuideHeader
        guide={guide}
        actions={
          draft ? (
            <>
              <AdminButton icon="close" label="취소" onClick={() => setDraft(null)} />
              <AdminButton
                icon="check"
                label="편집 저장"
                variant="dark"
                disabled={!isValid || !isChanged}
                onClick={saveEdit}
              />
            </>
          ) : (
            <AdminButton icon="edit" label="내용 편집" onClick={startEdit} />
          )
        }
      />

      {notice && (
        <p role="status" className="rounded-[10px] bg-[#E7DCC6]/60 px-[16px] py-[10px] text-[12px] text-[#2B2118]/70">
          {notice}
        </p>
      )}

      <div className="grid grid-cols-1 items-start gap-[20px] xl:grid-cols-[minmax(0,1fr)_366px]">
        <div className="flex min-w-0 flex-col gap-[16px]">
          {draft && (
            <Card title="수정 메모" description={editHint(guide)}>
              <div className="p-[20px]">
                <TextArea
                  label="무엇을 왜 고쳤는지"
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
        </div>
        <div className="flex min-w-0 flex-col gap-[16px]">
          <ReviewPanel guide={guide} role={role} editing={!!draft} onSubmit={submitReview} />
          <ReviewChecklist />
          <ReviewHistory records={guide.history} />
        </div>
      </div>
    </>
  );
}

function editHint(guide: GuideDetail) {
  if (guide.status === "APPROVED") return `저장하면 새 버전(v${guide.version + 1})이 검수 대기로 만들어집니다.`;
  if (guide.status === "REJECTED") return "저장하면 다시 검수 대기가 됩니다.";
  return "저장하면 검수 이력에 함께 남습니다.";
}
