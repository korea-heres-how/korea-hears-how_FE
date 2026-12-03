// 관리자 화면들이 같이 쓰는 값의 종류. (API를 연동할 때 서버 응답을 이 형태로 바꿔서 쓴다)

// 배지·아이콘 상자의 색 종류
export type Tone = "orange" | "green" | "red" | "beige" | "gray";

export type GuideStatus = "PENDING" | "APPROVED" | "REJECTED";
export type GenerationStatus = "REQUESTED" | "SUCCESS" | "FAILED";
export type FeedbackType = "GUIDE" | "CHATBOT" | "SIGN";
export type ErrorSeverity = "CRITICAL" | "WARNING" | "INFO";

export type GuideSummary = {
  id: number;
  placeName: string;
  placeId: string;
  region: string; // 서울 종로구
  language: string; // 화면에 보여줄 언어 이름 (한국어, English)
  version: number;
  status: GuideStatus;
  summary: string;
  editorName: string;
  updatedAt: string; // ISO 시각
};

export type GenerationSummary = {
  id: number;
  placeName: string;
  placeId: string;
  language: string;
  status: GenerationStatus;
  guideId: number | null; // 성공해서 만들어진 가이드
  startedAt: string;
  completedAt: string | null; // 진행 중이면 null
  requesterName: string;
  errorCode: string | null;
  errorMessage: string | null;
};

export type FeedbackSummary = {
  id: number;
  type: FeedbackType;
  helpful: boolean;
  comment: string | null;
  createdAt: string;
};

export type ErrorLogSummary = {
  id: number;
  severity: ErrorSeverity;
  code: string;
  message: string;
  occurredAt: string;
};

// 가이드 본문: 요약 + 섹션들
export type GuideContentValue = {
  summary: string;
  sections: { id: string; title: string; body: string }[];
};

export type ReviewDecision = "APPROVED" | "REJECTED";
// 이력에 남는 동작. SUPERSEDED는 새 승인본이 나와 교체된 경우
export type ReviewAction = ReviewDecision | "EDIT" | "SUPERSEDED";

export type ReviewRecord = {
  id: number;
  action: ReviewAction;
  version: number;
  comment: string;
  reviewerName: string;
  reviewedAt: string;
};

export type GuideDetail = Omit<GuideSummary, "summary"> & {
  content: GuideContentValue;
  history: ReviewRecord[]; // 최신이 앞
};

export type UserStatus = "ACTIVE" | "DELETED";
export type LoginType = "EMAIL" | "GOOGLE" | "APPLE";

export type UserSummary = {
  id: number;
  name: string;
  email: string;
  language: string;
  country: string;
  status: UserStatus;
  loginType: LoginType;
  emailVerified: boolean;
  favoriteCount: number;
  joinedAt: string;
  lastActiveAt: string;
  deletedAt: string | null;
};
