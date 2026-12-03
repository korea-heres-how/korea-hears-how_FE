import AdminIcon from "../components/AdminIcon";
import IconBox from "../components/IconBox";
import { formatDateTime } from "../format";
import { FEEDBACK_REASON, FEEDBACK_TYPE } from "../labels";
import type { FeedbackSummary } from "../types";
import ReactionTag from "./ReactionTag";

// 피드백 한 건
export default function FeedbackItem({ feedback }: { feedback: FeedbackSummary }) {
  const type = FEEDBACK_TYPE[feedback.type];
  return (
    <article className="flex flex-col gap-[12px] px-[20px] py-[18px] md:flex-row">
      <IconBox icon={type.icon} tone={feedback.helpful ? "green" : "red"} size={36} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-[9px] gap-y-[4px]">
          <h2 className="text-[11px] leading-[19px] font-medium text-[#2B2118]/55">{type.label}</h2>
          <ReactionTag helpful={feedback.helpful} />
          {feedback.placeName && (
            <span className="flex min-w-0 items-center gap-[4px] text-[10.5px] text-[#2B2118]/40">
              <AdminIcon name="pin" size={11} />
              <span className="truncate">{feedback.placeName}</span>
            </span>
          )}
          <time dateTime={feedback.createdAt} className="text-[10.5px] text-[#2B2118]/35 md:ml-auto">
            {formatDateTime(feedback.createdAt)}
          </time>
        </div>

        {feedback.comment ? (
          <p className="mt-[8px] rounded-[9px] bg-[#FBF6EA]/70 px-[12px] py-[8px] text-[12px] leading-[19px] break-words whitespace-pre-line text-[#2B2118]/70">
            “{feedback.comment}”
          </p>
        ) : (
          <p className="mt-[8px] text-[11.5px] leading-[19px] text-[#2B2118]/35">남긴 의견 없이 반응만 기록되었습니다.</p>
        )}

        <div className="mt-[9px] flex items-center justify-between gap-[12px]">
          {feedback.reasonTags.length > 0 ? (
            <ul aria-label="사유" className="flex flex-wrap gap-[6px]">
              {feedback.reasonTags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[#2B2118]/10 bg-white px-[8px] py-[2px] text-[10px] leading-[15px] text-[#2B2118]/55"
                >
                  {FEEDBACK_REASON[tag]}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[10px] text-[#2B2118]/30">사유 태그 없음</p>
          )}
          {feedback.language && <span className="shrink-0 text-[10px] text-[#2B2118]/30">{feedback.language}</span>}
        </div>
      </div>
    </article>
  );
}
