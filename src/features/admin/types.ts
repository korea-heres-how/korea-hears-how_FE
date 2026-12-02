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
  startedAt: string;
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
