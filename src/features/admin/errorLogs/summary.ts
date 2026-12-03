import type { AdminErrorLog } from "../../../api/admin/types";

// 오늘(이 컴퓨터 시각 기준 0시부터) 발생한 건수.
// 받은 로그가 전부 오늘 것이고 더 남아 있으면 실제로는 더 많을 수 있어서 "100건 이상"으로 보여준다.
export function todayCountText(logs: AdminErrorLog[], total: number) {
  const midnight = new Date().setHours(0, 0, 0, 0);
  const count = logs.filter((log) => new Date(log.createdAt).getTime() >= midnight).length;
  return `${count}건${count > 0 && count === logs.length && total > count ? " 이상" : ""}`;
}

// 가장 많이 난 오류 코드. 개수가 같으면 더 최근 것, 로그가 없으면 null
export function topErrorCode(logs: AdminErrorLog[]) {
  const counts = new Map<string, number>();
  for (const { errorCode } of logs) counts.set(errorCode, (counts.get(errorCode) ?? 0) + 1);

  let top: { code: string; count: number } | null = null;
  for (const [code, count] of counts) {
    if (!top || count > top.count) top = { code, count };
  }
  return top;
}
