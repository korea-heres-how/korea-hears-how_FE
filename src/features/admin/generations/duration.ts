import type { AdminGeneration } from "../../../api/admin/types";

// 생성에 걸린 시간(초). 아직 끝나지 않았으면 null
export function durationSeconds(g: AdminGeneration) {
  if (!g.completedAt) return null;
  return (new Date(g.completedAt).getTime() - new Date(g.createdAt).getTime()) / 1000;
}

// 평균 시간(초). 끝난 것이 없으면 null
export function averageSeconds(list: AdminGeneration[]) {
  const seconds = list.map(durationSeconds).filter((s) => s !== null);
  return seconds.length === 0 ? null : seconds.reduce((sum, s) => sum + s, 0) / seconds.length;
}
