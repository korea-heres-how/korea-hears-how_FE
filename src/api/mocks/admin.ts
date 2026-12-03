import type {
  ErrorLogSummary,
  FeedbackSummary,
  GenerationSummary,
  GuideDetail,
  GuideSummary,
  UserSummary,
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

const gyeongbokgungSections = [
  { id: "intro", title: "이곳은 어떤 곳인가요", body: "경복궁은 1395년에 세워진 조선의 첫 번째 궁궐입니다. 지금은 담장 너머로 북악산 능선이 그대로 보여 사진 찍기 좋은 장소로도 잘 알려져 있습니다." },
  { id: "spots", title: "꼭 봐야 할 세 곳", body: "근정전의 넓은 마당, 연못 위에 떠 있는 경회루, 그리고 향원정으로 이어지는 다리입니다. 오전에는 근정전이, 오후에는 경회루가 빛을 잘 받습니다." },
  { id: "info", title: "이용 안내", body: "화요일은 휴무입니다. 한복을 입으면 입장료가 면제되고, 마지막 입장은 관람 종료 1시간 전까지입니다." },
];

// 가이드 상세 예시. 경복궁만 PDF 내용이고 나머지는 자리만 채운 글이다.
export function getMockGuideDetail(id: number): GuideDetail | null {
  const found = mockGuides.find((g) => g.id === id);
  if (!found) return null;
  const { summary, ...rest } = found;
  const isGyeongbokgung = id === 1042;
  return {
    ...rest,
    content: {
      summary: summary || `${found.placeName} 가이드의 예시 요약입니다.`,
      sections: isGyeongbokgung
        ? gyeongbokgungSections
        : gyeongbokgungSections.map((s) => ({ ...s, body: `${found.placeName} 가이드의 예시 본문입니다.` })),
    },
    history: isGyeongbokgung
      ? [
          { id: 2, action: "REJECTED", version: 2, comment: "3번 섹션의 휴무 안내가 계절별로 다릅니다. 공식 안내 기준으로 다시 확인해주세요.", reviewerName: "관리자 김민재", reviewedAt: hoursAgo(23) },
          { id: 1, action: "APPROVED", version: 1, comment: "동선 설명이 자연스럽습니다.", reviewerName: "관리자 김민재", reviewedAt: hoursAgo(53) },
        ]
      : found.status === "PENDING"
        ? []
        : [{ id: 1, action: found.status, version: found.version, comment: "예시 검수 의견입니다.", reviewerName: "관리자 김민재", reviewedAt: found.updatedAt }],
  };
}

// 최근 가입 순. 이메일은 실제로 쓰이지 않는 example.com 주소다.
export const mockUsers: UserSummary[] = [
  { id: 110, name: "박서준", email: "seojun.park@example.com", language: "한국어", country: "대한민국", status: "ACTIVE", loginType: "EMAIL", emailVerified: true, favoriteCount: 3, joinedAt: "2026-11-08T10:00:00+09:00", lastActiveAt: hoursAgo(50), deletedAt: null },
  { id: 109, name: "陈晓", email: "chenxiao@example.com", language: "中文", country: "中国", status: "ACTIVE", loginType: "EMAIL", emailVerified: true, favoriteCount: 8, joinedAt: "2026-10-02T10:00:00+09:00", lastActiveAt: hoursAgo(20), deletedAt: null },
  { id: 108, name: "김지우", email: "jiwoo.kim@example.com", language: "한국어", country: "대한민국", status: "ACTIVE", loginType: "GOOGLE", emailVerified: true, favoriteCount: 12, joinedAt: "2026-09-14T10:00:00+09:00", lastActiveAt: hoursAgo(7), deletedAt: null },
  { id: 107, name: "Ethan Parker", email: "ethan.parker@example.com", language: "English", country: "United States", status: "ACTIVE", loginType: "APPLE", emailVerified: true, favoriteCount: 5, joinedAt: "2026-08-03T10:00:00+09:00", lastActiveAt: hoursAgo(9), deletedAt: null },
  { id: 106, name: "佐藤美咲", email: "misaki.sato@example.com", language: "日本語", country: "日本", status: "ACTIVE", loginType: "EMAIL", emailVerified: true, favoriteCount: 21, joinedAt: "2026-07-19T10:00:00+09:00", lastActiveAt: hoursAgo(18), deletedAt: null },
  { id: 105, name: "Nguyễn Minh", email: "minh.nguyen@example.com", language: "Tiếng Việt", country: "Việt Nam", status: "ACTIVE", loginType: "GOOGLE", emailVerified: true, favoriteCount: 0, joinedAt: "2026-06-21T10:00:00+09:00", lastActiveAt: hoursAgo(30), deletedAt: null },
  { id: 104, name: "Camille Rousseau", email: "camille.rousseau@example.com", language: "Français", country: "France", status: "ACTIVE", loginType: "EMAIL", emailVerified: true, favoriteCount: 4, joinedAt: "2026-05-11T10:00:00+09:00", lastActiveAt: hoursAgo(55), deletedAt: null },
  { id: 103, name: "이하늘", email: "haneul.lee@example.com", language: "한국어", country: "대한민국", status: "DELETED", loginType: "EMAIL", emailVerified: true, favoriteCount: 0, joinedAt: "2026-04-20T10:00:00+09:00", lastActiveAt: hoursAgo(900), deletedAt: hoursAgo(890) },
  { id: 102, name: "Lucas Martin", email: "lucas.martin@example.com", language: "English", country: "Canada", status: "ACTIVE", loginType: "EMAIL", emailVerified: true, favoriteCount: 2, joinedAt: "2026-03-15T10:00:00+09:00", lastActiveAt: hoursAgo(100), deletedAt: null },
  { id: 101, name: "Anna Schmidt", email: "anna.schmidt@example.com", language: "English", country: "Germany", status: "DELETED", loginType: "GOOGLE", emailVerified: true, favoriteCount: 0, joinedAt: "2026-02-02T10:00:00+09:00", lastActiveAt: hoursAgo(1500), deletedAt: hoursAgo(1490) },
];
