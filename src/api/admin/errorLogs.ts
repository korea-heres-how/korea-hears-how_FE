import { toUtcIso } from "../dates";
import { adminRequest } from "./client";
import {
  ADMIN_ERROR_SOURCES,
  type AdminErrorLogListParams,
  type AdminErrorLogPage,
  type AdminErrorLogSummary,
  type AdminErrorSource,
} from "./types";

// GET /api/admin/error-logs (SUPER_ADMIN 전용, 최신순)
// 서버의 errorCode 조건은 부분 검색이 안 돼서 쓰지 않는다. → getAdminErrorLogsForSearch
export async function getAdminErrorLogs({ page, pageSize, source }: AdminErrorLogListParams): Promise<AdminErrorLogPage> {
  const data = await adminRequest<AdminErrorLogPage>("/api/admin/error-logs", {
    query: { page, page_size: pageSize, source },
  });
  return {
    totalElements: data.totalElements,
    items: data.items.map((log) => ({
      errorLogId: log.errorLogId,
      createdAt: toUtcIso(log.createdAt),
      requestPath: log.requestPath,
      httpStatus: log.httpStatus,
      errorCode: log.errorCode,
      source: log.source,
      requestId: log.requestId,
      summary: log.summary,
    })),
  };
}

// GET /api/admin/error-logs 를 100건씩 최대 5번 불러 최근 500건을 모은다. (화면에서 오류 코드를 부분 검색하는 용도)
const SEARCH_MAX_PAGES = 5;
export async function getAdminErrorLogsForSearch(source?: AdminErrorSource): Promise<AdminErrorLogPage> {
  const first = await getAdminErrorLogs({ page: 1, pageSize: 100, source });
  const pages = Math.min(SEARCH_MAX_PAGES, Math.ceil(first.totalElements / 100));
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, pages - 1) }, (_, i) => getAdminErrorLogs({ page: i + 2, pageSize: 100, source })),
  );
  // 불러오는 사이 새 로그가 쌓이면 같은 로그가 두 번 올 수 있어서 번호로 한 번만 남긴다.
  const logs = new Map([first, ...rest].flatMap((page) => page.items).map((log) => [log.errorLogId, log]));
  return { items: [...logs.values()], totalElements: first.totalElements };
}

// GET /api/admin/error-logs 를 여러 번 불러 숫자 카드와 탭 개수를 만든다. 집계 API는 따로 없다.
// recent: 최근 100건(서버가 한 번에 주는 최대)
export async function getAdminErrorLogSummary(): Promise<AdminErrorLogSummary> {
  const [recent, ...bySource] = await Promise.all([
    getAdminErrorLogs({ page: 1, pageSize: 100 }),
    ...ADMIN_ERROR_SOURCES.map((source) => getAdminErrorLogs({ page: 1, pageSize: 1, source })),
  ]);
  return {
    total: recent.totalElements,
    recent: recent.items,
    bySource: Object.fromEntries(ADMIN_ERROR_SOURCES.map((source, i) => [source, bySource[i].totalElements])),
  };
}
