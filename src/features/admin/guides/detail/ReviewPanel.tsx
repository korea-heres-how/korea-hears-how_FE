import { useState } from "react";
import type { AdminGuideDetail, AdminReviewDecision, AdminRole } from "../../../../api/admin/types";
import AdminButton from "../../components/AdminButton";
import AdminIcon from "../../components/AdminIcon";
import Card from "../../components/Card";
import TextArea from "../../components/TextArea";
import { COMMENT_MAX } from "./limits";

type ReviewPanelProps = {
  guide: AdminGuideDetail;
  role: AdminRole;
  // 내용 편집 중에는 검수할 수 없다.
  editing: boolean;
  busy: boolean; // 저장하는 중
  onSubmit: (decision: AdminReviewDecision, comment: string) => void;
};

// 검수 결정: 승인/반려 + 의견. SUPER_ADMIN만, 검수 대기 상태에서만 할 수 있다. (서버 규칙)
export default function ReviewPanel({ guide, role, editing, busy, onSubmit }: ReviewPanelProps) {
  const [decision, setDecision] = useState<AdminReviewDecision>("APPROVE");
  const [comment, setComment] = useState("");
  const [error, setError] = useState(false);

  const blocked =
    role !== "SUPER_ADMIN"
      ? "승인·반려는 최고 관리자(SUPER_ADMIN)만 할 수 있습니다."
      : guide.reviewStatus === "APPROVED"
        ? "이미 승인된 가이드입니다. 내용을 편집하면 새 버전으로 다시 검수할 수 있습니다."
        : guide.reviewStatus === "REJECTED"
          ? "반려된 가이드입니다. 내용을 편집하면 다시 검수 대기가 됩니다."
          : editing
            ? "편집을 저장하거나 취소한 뒤 검수할 수 있습니다."
            : "";

  const handleSubmit = () => {
    const text = comment.trim();
    if (decision === "REJECT" && !text) return setError(true);
    onSubmit(decision, text);
  };

  if (blocked) {
    return (
      <Card title="검수 결정">
        <p className="p-[20px] text-[12px] leading-[20px] text-[#2B2118]/55">{blocked}</p>
      </Card>
    );
  }

  return (
    <Card title="검수 결정" description="승인·반려 모두 가능한 권한입니다.">
      <div className="flex flex-col gap-[14px] p-[20px]">
        <div role="group" aria-label="검수 결정" className="grid grid-cols-2 gap-[8px]">
          <DecisionButton
            label="승인"
            icon="check"
            active={decision === "APPROVE"}
            activeClassName="border-[#4E9179] bg-[#4E9179]"
            onClick={() => {
              setDecision("APPROVE");
              setError(false);
            }}
          />
          <DecisionButton
            label="반려"
            icon="close"
            active={decision === "REJECT"}
            activeClassName="border-[#B4453A] bg-[#B4453A]"
            onClick={() => setDecision("REJECT")}
          />
        </div>
        <TextArea
          label="검수 의견"
          value={comment}
          onChange={(value) => {
            setComment(value);
            setError(false);
          }}
          maxLength={COMMENT_MAX}
          placeholder={
            decision === "APPROVE" ? "승인 이유나 남길 메모를 적어주세요. (선택)" : "반려하는 이유를 적어주세요. (필수)"
          }
          error={error ? "반려할 때는 이유를 입력해주세요." : undefined}
        />
        <AdminButton
          icon="send"
          label={busy ? "저장 중…" : "검수 결과 저장"}
          variant="dark"
          fullWidth
          disabled={busy}
          onClick={handleSubmit}
        />
        <p className="text-[10px] leading-[16px] text-[#2B2118]/35">
          저장 시 현재 버전(v{guide.version})이 함께 전송됩니다. 다른 사람이 먼저 수정했다면 충돌로 처리됩니다.
        </p>
      </div>
    </Card>
  );
}

type DecisionButtonProps = {
  label: string;
  icon: "check" | "close";
  active: boolean;
  activeClassName: string;
  onClick: () => void;
};

function DecisionButton({ label, icon, active, activeClassName, onClick }: DecisionButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex h-[43px] items-center justify-center gap-[8px] rounded-[10px] border text-[12px] font-medium ${
        active ? `text-[#F1E6D2] ${activeClassName}` : "border-[#2B2118]/10 bg-white text-[#2B2118]/55 hover:bg-[#2B2118]/5"
      }`}
    >
      <AdminIcon name={icon} size={14} />
      {label}
    </button>
  );
}
