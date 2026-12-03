import { toUtcIso } from "../dates";
import { adminRequest } from "./client";
import type { AdminFeedbackListParams, AdminFeedbackPage, AdminFeedbackSummary } from "./types";

// GET /api/admin/feedbacks (안내문·챗봇·가이드 피드백 통합 조회)
// swagger의 응답 형식(scanId)은 실제와 다르다. 2026-12-03에 확인한 실제 응답 기준.
export async function getAdminFeedbacks({ page, pageSize, feedbackType, helpful }: AdminFeedbackListParams): Promise<AdminFeedbackPage> {
  const data = await adminRequest<AdminFeedbackPage>("/api/admin/feedbacks", {
    query: { page, page_size: pageSize, feedbackType, helpful },
  });
  return {
    totalElements: data.totalElements,
    items: data.items.map((feedback) => ({
      feedbackId: feedback.feedbackId,
      feedbackType: feedback.feedbackType,
      targetId: feedback.targetId,
      helpful: feedback.helpful,
      reasonTags: feedback.reasonTags ?? [],
      comment: feedback.comment,
      createdAt: toUtcIso(feedback.createdAt),
    })),
  };
}

// GET /api/admin/feedbacks 를 조건별로 불러 전체 개수(totalElements)를 센다. 집계 API는 따로 없다.
// 사유는 최근 "개선 필요" 100건(서버가 한 번에 주는 최대)만 모은다.
export async function getAdminFeedbackSummary(): Promise<AdminFeedbackSummary> {
  const [good, bad, guide, chat, sign] = await Promise.all([
    getAdminFeedbacks({ page: 1, pageSize: 1, helpful: true }),
    getAdminFeedbacks({ page: 1, pageSize: 100, helpful: false }),
    getAdminFeedbacks({ page: 1, pageSize: 1, feedbackType: "GUIDE" }),
    getAdminFeedbacks({ page: 1, pageSize: 1, feedbackType: "AI_CHAT" }),
    getAdminFeedbacks({ page: 1, pageSize: 1, feedbackType: "SIGN_SCAN" }),
  ]);
  return {
    good: good.totalElements,
    bad: bad.totalElements,
    byType: {
      ALL: good.totalElements + bad.totalElements,
      GUIDE: guide.totalElements,
      AI_CHAT: chat.totalElements,
      SIGN_SCAN: sign.totalElements,
    },
    recentReasonTags: bad.items.flatMap((feedback) => feedback.reasonTags),
  };
}
