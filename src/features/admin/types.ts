// 관리자 화면들이 같이 쓰는 값의 종류. (API를 연동할 때 서버 응답을 이 형태로 바꿔서 쓴다)

// 배지·아이콘 상자의 색 종류
export type Tone = "orange" | "green" | "red" | "beige" | "gray";

export type GenerationStatus = "REQUESTED" | "SUCCESS" | "FAILED";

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
