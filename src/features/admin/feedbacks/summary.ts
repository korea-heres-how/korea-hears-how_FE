import type { FeedbackReasonTag } from "../../../api/feedback";

// 가장 많이 고른 사유. 개수가 같으면 먼저 나온 것, 사유가 하나도 없으면 null
export function topReason(tags: FeedbackReasonTag[]) {
  const counts = new Map<FeedbackReasonTag, number>();
  for (const tag of tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);

  let top: { tag: FeedbackReasonTag; count: number } | null = null;
  for (const [tag, count] of counts) {
    if (!top || count > top.count) top = { tag, count };
  }
  return top;
}
