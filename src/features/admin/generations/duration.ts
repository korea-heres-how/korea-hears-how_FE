import type { GenerationSummary } from "../types";

// 생성에 걸린 시간(초). 아직 끝나지 않았으면 null
export function durationSeconds(g: GenerationSummary) {
  if (!g.completedAt) return null;
  return (new Date(g.completedAt).getTime() - new Date(g.startedAt).getTime()) / 1000;
}

// 성공한 생성의 평균 시간(초). 성공한 것이 없으면 null
export function averageSuccessSeconds(list: GenerationSummary[]) {
  const seconds = list
    .filter((g) => g.status === "SUCCESS")
    .map(durationSeconds)
    .filter((s) => s !== null);
  return seconds.length === 0 ? null : seconds.reduce((sum, s) => sum + s, 0) / seconds.length;
}
