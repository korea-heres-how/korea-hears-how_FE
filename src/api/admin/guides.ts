import { toUtcIso } from "../dates";
import { adminRequest } from "./client";
import type {
  AdminGuideCounts,
  AdminGuideDetail,
  AdminGuideEditBody,
  AdminGuideListParams,
  AdminGuidePage,
  AdminGuideReviewBody,
  AdminGuideReviewPage,
  AdminGuideSummary,
} from "./types";

// GET /api/admin/guides (검수 가이드 목록)
export async function getAdminGuides({ page, pageSize, status, language, placeId, sort, direction }: AdminGuideListParams): Promise<AdminGuidePage> {
  const data = await adminRequest<AdminGuidePage>("/api/admin/guides", {
    query: { page, page_size: pageSize, status, language, placeId, sort, direction },
  });
  return {
    totalElements: data.totalElements,
    items: data.items.map((guide) => ({
      guideId: guide.guideId,
      placeId: guide.placeId,
      placeName: guide.placeName,
      region: guide.region,
      language: guide.language,
      version: guide.version,
      reviewStatus: guide.reviewStatus,
      summary: guide.summary,
      createdAt: toUtcIso(guide.createdAt),
      updatedAt: toUtcIso(guide.updatedAt),
    })),
  };
}

// GET /api/admin/guides 를 상태별로 1건씩 불러 전체 개수(totalElements)만 쓴다. 집계 API는 따로 없다.
export async function getAdminGuideCounts(): Promise<AdminGuideCounts> {
  const [pending, approved, rejected] = await Promise.all([
    getAdminGuides({ page: 1, pageSize: 1, status: "PENDING" }),
    getAdminGuides({ page: 1, pageSize: 1, status: "APPROVED" }),
    getAdminGuides({ page: 1, pageSize: 1, status: "REJECTED" }),
  ]);
  return {
    ALL: pending.totalElements + approved.totalElements + rejected.totalElements,
    PENDING: pending.totalElements,
    APPROVED: approved.totalElements,
    REJECTED: rejected.totalElements,
  };
}

// 장소별로 이름이 있는 가이드 목록. 같은 장소를 다시 조회하지 않게 기억해 둔다.
const namedGuides = new Map<string, Promise<AdminGuideSummary[]>>();

// GET /api/admin/guides?placeId= 로 장소 이름·지역을 찾는다. (상세·생성 이력 응답에는 없다)
// 같은 언어의 가이드를 먼저 쓴다. 못 찾아도 화면은 볼 수 있게 오류를 내지 않는다.
export async function findAdminPlace(placeId: string, language: string) {
  let request = namedGuides.get(placeId);
  if (!request) {
    request = getAdminGuides({ page: 1, pageSize: 100, placeId }).then(({ items }) => items.filter((g) => g.placeName));
    namedGuides.set(placeId, request);
  }
  try {
    const named = await request;
    const sameLanguage = named.find((guide) => guide.language === language);
    // 그 언어의 가이드가 나중에 생길 수 있으므로 없었던 결과는 기억하지 않는다.
    if (!sameLanguage) namedGuides.delete(placeId);
    return sameLanguage ?? named[0];
  } catch (e) {
    namedGuides.delete(placeId);
    console.warn("[admin] 장소 이름을 불러오지 못함", e);
    return undefined;
  }
}

// GET /api/admin/guides/{guideId} (검수 가이드 상세)
// swagger의 응답 형식(scanId)은 실제와 다르다. 2026-12-03에 확인한 실제 응답 기준.
export async function getAdminGuide(guideId: number): Promise<AdminGuideDetail> {
  const data = await adminRequest<AdminGuideDetail>(`/api/admin/guides/${guideId}`);
  const place = data.placeName ? data : await findAdminPlace(data.placeId, data.language);
  return {
    guideId: data.guideId,
    placeId: data.placeId,
    placeName: place?.placeName,
    region: place?.region,
    language: data.language,
    version: data.version,
    reviewStatus: data.reviewStatus,
    rowVersion: data.rowVersion,
    content: data.content,
    updatedAt: toUtcIso(data.updatedAt),
  };
}

// PATCH /api/admin/guides/{guideId} (가이드 편집)
// 승인본을 고치면 새 버전이 만들어져서 응답의 guideId가 달라진다.
export function editAdminGuide(guideId: number, body: AdminGuideEditBody) {
  return adminRequest<{ guideId: number }>(`/api/admin/guides/${guideId}`, { method: "PATCH", body });
}

// POST /api/admin/guides/{guideId}/reviews (가이드 승인·반려, SUPER_ADMIN 전용)
export async function reviewAdminGuide(guideId: number, body: AdminGuideReviewBody): Promise<void> {
  await adminRequest(`/api/admin/guides/${guideId}/reviews`, { method: "POST", body });
}

// GET /api/admin/guides/{guideId}/reviews (검수·편집 이력) 최근 20건(서버가 한 번에 주는 최대)
export async function getAdminGuideReviews(guideId: number): Promise<AdminGuideReviewPage> {
  const data = await adminRequest<AdminGuideReviewPage>(`/api/admin/guides/${guideId}/reviews`, {
    query: { page: 1, page_size: 20, direction: "DESC" },
  });
  return {
    totalElements: data.totalElements,
    items: data.items.map((review) => ({
      reviewId: review.reviewId,
      adminId: review.adminId,
      decision: review.decision,
      comment: review.comment,
      guideVersion: review.guideVersion,
      reviewedAt: toUtcIso(review.reviewedAt),
    })),
  };
}
