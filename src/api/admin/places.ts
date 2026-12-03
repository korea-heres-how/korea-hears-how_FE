import { toUtcIso } from "../dates";
import { adminRequest } from "./client";
import type { AdminPlaceName, AdminPlaceNameResponse, AdminPlaceSyncResult } from "./types";

// POST /api/admin/places/sync (placeIds는 1~5개, kto-ko-숫자 형식)
// 실제 장소 정보를 바꾸는 요청이다. 일부만 실패해도 200으로 오고 items에 항목별 결과가 담긴다.
export async function syncAdminPlaces(placeIds: string[]): Promise<AdminPlaceSyncResult> {
  const data = await adminRequest<AdminPlaceSyncResult>("/api/admin/places/sync", {
    method: "POST",
    body: { placeIds },
  });
  return {
    outcome: data.outcome,
    requestedCount: data.requestedCount,
    createdCount: data.createdCount,
    updatedCount: data.updatedCount,
    unchangedCount: data.unchangedCount,
    failedCount: data.failedCount,
    startedAt: toUtcIso(data.startedAt),
    completedAt: toUtcIso(data.completedAt),
    items: data.items.map((item) => ({
      placeId: item.placeId,
      status: item.status,
      errorCode: item.errorCode ?? null,
    })),
  };
}

// 서버가 한 번에 주는 최대 검색 결과 수
export const PLACE_SEARCH_MAX = 50;

// GET /api/admin/places/search/names (국문 장소명 검색, 초안 생성에 쓸 장소 ID를 함께 준다)
// 빈 글자는 보내면 안 된다(400). keyword는 최대 100자
export async function searchAdminPlaceNames(keyword: string): Promise<AdminPlaceName[]> {
  const data = await adminRequest<AdminPlaceNameResponse[]>("/api/admin/places/search/names", {
    query: { keyword, page: 1, page_size: PLACE_SEARCH_MAX },
  });
  return data.map((place) => ({ placeId: place.place_id, name: place.name, category: place.category ?? "" }));
}
