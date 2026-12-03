import { toUtcIso } from "../dates";
import { adminRequest } from "./client";
import type {
  AdminGeneration,
  AdminGenerationListParams,
  AdminGenerationPage,
  AdminGenerationSummary,
  AdminGuideLanguage,
} from "./types";

function toGeneration(g: AdminGeneration): AdminGeneration {
  return {
    generationId: g.generationId,
    placeId: g.placeId,
    language: g.language,
    status: g.status,
    guideId: g.guideId ?? null,
    createdAt: toUtcIso(g.createdAt),
    completedAt: g.completedAt ? toUtcIso(g.completedAt) : null,
    errorCode: g.errorCode ?? null,
  };
}

// GET /api/admin/guide-generations (AI 생성 이력, 최신순)
export async function getAdminGenerations({ page, pageSize, status }: AdminGenerationListParams): Promise<AdminGenerationPage> {
  const data = await adminRequest<AdminGenerationPage>("/api/admin/guide-generations", {
    query: { page, page_size: pageSize, status },
  });
  return { totalElements: data.totalElements, items: data.items.map(toGeneration) };
}

// GET /api/admin/guide-generations 를 상태별로 불러 개수를 센다. 집계 API는 따로 없다.
// 평균 시간과 최근 초안은 최근 성공 100건(서버가 한 번에 주는 최대)만 쓴다.
export async function getAdminGenerationSummary(): Promise<AdminGenerationSummary> {
  const [success, failed, requested] = await Promise.all([
    getAdminGenerations({ page: 1, pageSize: 100, status: "SUCCESS" }),
    getAdminGenerations({ page: 1, pageSize: 1, status: "FAILED" }),
    getAdminGenerations({ page: 1, pageSize: 1, status: "REQUESTED" }),
  ]);
  return {
    counts: {
      ALL: success.totalElements + failed.totalElements + requested.totalElements,
      SUCCESS: success.totalElements,
      FAILED: failed.totalElements,
      REQUESTED: requested.totalElements,
    },
    recentSuccesses: success.items,
  };
}

// POST /api/admin/places/{placeId}/guide-generations (AI 가이드 초안 생성, SUPER_ADMIN 전용)
export async function generateAdminGuide(placeId: string, language: AdminGuideLanguage): Promise<AdminGeneration> {
  const data = await adminRequest<AdminGeneration>(`/api/admin/places/${encodeURIComponent(placeId)}/guide-generations`, {
    method: "POST",
    body: { language },
  });
  return toGeneration(data);
}
