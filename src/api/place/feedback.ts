import { ApiError, apiRequest } from "../client";
import { FeedbackAlreadySentError, type FeedbackResult, toFeedbackBody } from "../feedback";
import { markFeedbackSent } from "../feedbackSent";

// POST /api/guides/{guideId}/feedback { helpful, reasonTags?, comment? }
// 현재 승인된 가이드에만 평가할 수 있다. 이미 보냈으면 409 DUPLICATE_RESOURCE → FeedbackAlreadySentError
// 409는 승인본이 바뀐 경우에도 쓰일 수 있어서, 중복인지는 code로만 판단한다.
export async function sendGuideFeedback(guideId: number, result: FeedbackResult): Promise<void> {
  try {
    await apiRequest(`/api/guides/${guideId}/feedback`, { method: "POST", body: toFeedbackBody(result) });
    // 보낸 뒤에는 새로고침해도 다시 평가하지 못하게 기기에 기억한다.
    markFeedbackSent("guide", guideId);
  } catch (e) {
    if (e instanceof ApiError && e.code === "DUPLICATE_RESOURCE") {
      markFeedbackSent("guide", guideId);
      throw new FeedbackAlreadySentError();
    }
    throw e;
  }
}
