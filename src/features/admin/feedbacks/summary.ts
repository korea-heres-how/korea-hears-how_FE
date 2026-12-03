import type { FeedbackReasonTag } from "../../../api/feedback";
import type { FeedbackSummary } from "../types";

// 가장 많이 고른 사유. 개수가 같으면 목록에서 먼저 나온 것, 사유가 하나도 없으면 null
export function topReason(feedbacks: FeedbackSummary[]) {
  const counts = new Map<FeedbackReasonTag, number>();
  for (const tag of feedbacks.flatMap((f) => f.reasonTags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);

  let top: { tag: FeedbackReasonTag; count: number } | null = null;
  for (const [tag, count] of counts) {
    if (!top || count > top.count) top = { tag, count };
  }
  return top;
}
