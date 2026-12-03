import { toUtcIso } from "../dates";
import { adminRequest } from "./client";
import type { AdminPlaceSyncResult } from "./types";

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
