import type {
  ErrorLogSummary,
  FeedbackSummary,
  GenerationSummary,
  GuideSummary,
} from "../../features/admin/types";

// 관리자 화면 예시 데이터. 각 목록 API를 연동하면 지운다.
const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();

export const mockGuides: GuideSummary[] = [
  { id: 1042, placeName: "경복궁", placeId: "kto-ko-126508", region: "서울 종로구", language: "한국어", version: 3, status: "PENDING", summary: "조선 왕조의 법궁으로, 근정전과 경회루를 따라 걷는 2시간 동선을 추천합니다. 오전 10시 수문장 교대식을 기준으로 움직이면 가장 자연스럽습니다.", editorName: "에디터 한서연", updatedAt: hoursAgo(7) },
  { id: 1041, placeName: "광장시장", placeId: "kto-ko-126196", region: "서울 종로구", language: "한국어", version: 1, status: "PENDING", summary: "빈대떡 골목과 육회 골목이 나뉘어 있어 처음 방문하면 입구에서 동선을 정하는 편이 좋습니다. 좌석이 좁아 2인 이하 방문을 권합니다.", editorName: "에디터 박도현", updatedAt: hoursAgo(21) },
  { id: 1040, placeName: "남산서울타워", placeId: "kto-ko-129678", region: "서울 용산구", language: "English", version: 5, status: "PENDING", summary: "Cable car plus observatory is the simplest route. Arrive about 40 minutes before sunset to get both views.", editorName: "Editor Ethan Park", updatedAt: hoursAgo(30) },
  { id: 1039, placeName: "감천문화마을", placeId: "kto-ko-126143", region: "부산 사하구", language: "한국어", version: 2, status: "PENDING", summary: "언덕길이 이어지는 마을이라 입구에서 지도를 받고 오르는 동선을 권합니다. 실제 주민이 사는 곳이라 조용히 걷는 것이 좋습니다.", editorName: "에디터 한서연", updatedAt: hoursAgo(74) },
  { id: 1038, placeName: "북촌한옥마을", placeId: "kto-ko-126535", region: "서울 종로구", language: "한국어", version: 4, status: "APPROVED", summary: "", editorName: "관리자 김민재", updatedAt: hoursAgo(120) },
  { id: 1037, placeName: "해운대해수욕장", placeId: "kto-ko-126236", region: "부산 해운대구", language: "한국어", version: 3, status: "APPROVED", summary: "", editorName: "관리자 김민재", updatedAt: hoursAgo(170) },
  { id: 1036, placeName: "조계사", placeId: "kto-ko-129690", region: "서울 종로구", language: "English", version: 2, status: "REJECTED", summary: "", editorName: "Editor Ethan Park", updatedAt: hoursAgo(240) },
  { id: 1035, placeName: "성산일출봉", placeId: "kto-ko-127422", region: "제주 서귀포시", language: "한국어", version: 2, status: "APPROVED", summary: "", editorName: "에디터 박도현", updatedAt: hoursAgo(280) },
  { id: 1034, placeName: "인사동", placeId: "kto-ko-126510", region: "서울 종로구", language: "English", version: 1, status: "REJECTED", summary: "", editorName: "에디터 한서연", updatedAt: hoursAgo(320) },
];

export const mockGenerations: GenerationSummary[] = [
  { id: 1, placeName: "경복궁", placeId: "kto-ko-126508", language: "한국어", status: "SUCCESS", startedAt: hoursAgo(7) },
  { id: 2, placeName: "광장시장", placeId: "kto-ko-126196", language: "한국어", status: "SUCCESS", startedAt: hoursAgo(21) },
  { id: 3, placeName: "남산서울타워", placeId: "kto-ko-129678", language: "English", status: "SUCCESS", startedAt: hoursAgo(30) },
  { id: 4, placeName: "감천문화마을", placeId: "kto-ko-126143", language: "한국어", status: "SUCCESS", startedAt: hoursAgo(74) },
];

export const mockFeedbacks: FeedbackSummary[] = [
  { id: 1, type: "GUIDE", helpful: false, comment: "The cable car price in the guide is no longer accurate.", createdAt: hoursAgo(8) },
  { id: 2, type: "CHATBOT", helpful: false, comment: "지하철 막차 시간을 물었는데 관광지 소개만 반복했어요.", createdAt: hoursAgo(16) },
  { id: 3, type: "GUIDE", helpful: true, comment: null, createdAt: hoursAgo(19) },
  { id: 4, type: "SIGN", helpful: false, comment: "「屋台」の説明が少し不自然でした。", createdAt: hoursAgo(20) },
  { id: 5, type: "GUIDE", helpful: true, comment: null, createdAt: hoursAgo(23) },
  { id: 6, type: "CHATBOT", helpful: false, comment: "Asked for a 2-hour route but got a long list of every attraction.", createdAt: hoursAgo(28) },
  { id: 7, type: "GUIDE", helpful: true, comment: null, createdAt: hoursAgo(40) },
  { id: 8, type: "GUIDE", helpful: false, comment: null, createdAt: hoursAgo(52) },
  { id: 9, type: "SIGN", helpful: true, comment: null, createdAt: hoursAgo(60) },
  { id: 10, type: "CHATBOT", helpful: true, comment: null, createdAt: hoursAgo(75) },
];

export const mockErrorLogs: ErrorLogSummary[] = [
  { id: 1, severity: "CRITICAL", code: "GUIDE_GENERATION_UNAVAILABLE", message: "FastAPI section endpoint returned 503 while generating draft.", occurredAt: hoursAgo(8) },
  { id: 2, severity: "WARNING", code: "CHATBOT_TIMEOUT", message: "Chat completion exceeded 20s timeout, fallback answer returned.", occurredAt: hoursAgo(10) },
  { id: 3, severity: "WARNING", code: "KTO_RATE_LIMIT", message: "Tourism API rate limit reached, item skipped.", occurredAt: hoursAgo(17) },
  { id: 4, severity: "INFO", code: "ADMIN_LOGIN_FAILED", message: "Invalid password for admin login (5 attempts in 10 minutes).", occurredAt: hoursAgo(22) },
  { id: 5, severity: "WARNING", code: "ROW_VERSION_CONFLICT", message: "Review rejected because rowVersion was stale.", occurredAt: hoursAgo(26) },
  { id: 6, severity: "CRITICAL", code: "UPSTREAM_429", message: "LLM provider returned 429, retry queue saturated.", occurredAt: hoursAgo(43) },
];
