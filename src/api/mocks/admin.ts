import type { GenerationSummary } from "../../features/admin/types";

// 관리자 화면 예시 데이터. 생성 이력 API를 연동하면 지운다.
const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();

// 생성 이력 한 줄을 만든다. 걸린 시간(초)으로 끝난 시각을 정한다.
function generation(
  id: number,
  place: [name: string, id: string],
  language: string,
  hours: number,
  seconds: number,
  requesterName: string,
  result: { guideId: number } | { errorCode: string; errorMessage: string },
): GenerationSummary {
  const startedAt = hoursAgo(hours);
  const failed = "errorCode" in result;
  return {
    id,
    placeName: place[0],
    placeId: place[1],
    language,
    status: failed ? "FAILED" : "SUCCESS",
    guideId: failed ? null : result.guideId,
    startedAt,
    completedAt: new Date(new Date(startedAt).getTime() + seconds * 1000).toISOString(),
    requesterName,
    errorCode: failed ? result.errorCode : null,
    errorMessage: failed ? result.errorMessage : null,
  };
}

export const mockGenerations: GenerationSummary[] = [
  generation(1, ["경복궁", "kto-ko-126508"], "한국어", 7, 18.4, "에디터 한서연", { guideId: 1042 }),
  generation(2, ["광장시장", "kto-ko-126196"], "한국어", 21, 21.3, "에디터 박도현", { guideId: 1041 }),
  generation(3, ["남산서울타워", "kto-ko-129678"], "English", 30, 16.8, "Editor Ethan Park", { guideId: 1040 }),
  generation(4, ["감천문화마을", "kto-ko-126143"], "한국어", 74, 24.1, "에디터 한서연", { guideId: 1039 }),
  generation(5, ["성산일출봉", "kto-ko-127422"], "한국어", 100, 5.2, "에디터 박도현", { errorCode: "GUIDE_GENERATION_UNAVAILABLE", errorMessage: "FastAPI section time-out" }),
  generation(6, ["북촌한옥마을", "kto-ko-126535"], "English", 140, 19.9, "Editor Ethan Park", { guideId: 1038 }),
  generation(7, ["해운대해수욕장", "kto-ko-126236"], "한국어", 190, 17.6, "관리자 김민재", { guideId: 1037 }),
  generation(8, ["조계사", "kto-ko-129690"], "English", 240, 4.7, "Editor Ethan Park", { errorCode: "EMPTY_SECTION_RESULT", errorMessage: "source content missing" }),
  generation(9, ["인사동", "kto-ko-126510"], "English", 320, 20.5, "에디터 한서연", { guideId: 1034 }),
];
