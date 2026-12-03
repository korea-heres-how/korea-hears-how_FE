import type { FeedbackReasonTag } from "../feedback";

// SUPER_ADMIN: 모든 기능 / REVIEWER: 가이드 조회·편집, 생성 이력 조회
export type AdminRole = "SUPER_ADMIN" | "REVIEWER";

// POST /api/admin/auth/login 응답 data 중 쓰는 필드
export type AdminLoginResponse = {
  accessToken: string;
  role: AdminRole;
};

// GET /api/admin/me 응답 data
export type AdminMe = {
  adminId: number;
  loginId: string;
  name: string;
  role: AdminRole;
};

// 관리자 로그인 실패 종류
// - wrong: 아이디·비밀번호가 틀리거나 비활성 계정 (401)
// - invalid: 입력 형식이 잘못됨 (400)
// - tooMany: 짧은 시간에 너무 많이 시도 (429)
// - network: 서버에 연결하지 못함
// - server: 그 밖의 서버 오류 (503 등)
export type AdminLoginFailReason = "wrong" | "invalid" | "tooMany" | "network" | "server";

export type AdminUserStatus = "ACTIVE" | "DELETED";

// GET /api/admin/users 응답의 사용자 한 명
export type AdminUserSummary = {
  userId: number;
  email: string;
  name: string;
  status: AdminUserStatus;
  emailVerified: boolean;
  createdAt: string;
  deletedAt: string | null; // 탈퇴하지 않았으면 null
};

// GET /api/admin/users 응답 data 중 쓰는 필드
export type AdminUserPage = {
  items: AdminUserSummary[];
  totalElements: number;
};

// GET /api/admin/users 요청 값
export type AdminUserListParams = {
  page: number; // 1~1000
  pageSize: number; // 1~100
  status?: AdminUserStatus;
  name?: string; // 최대 20자
  email?: string; // 최대 100자
};

// 상태별 사용자 수
export type AdminUserCounts = Record<"ALL" | AdminUserStatus, number>;

// GET /api/admin/users/{userId} 응답 data
export type AdminUserDetail = AdminUserSummary & {
  displayName: string;
  profileImageUrl: string | null;
  appLanguage: "EN" | "KO" | "JA" | "ZH" | "ES" | "FR";
  loginType: "EMAIL" | "GOOGLE" | "APPLE";
  favoriteCount: number;
};

export type AdminFeedbackType = "GUIDE" | "AI_CHAT" | "SIGN_SCAN";

// GET /api/admin/feedbacks 응답의 피드백 한 건
export type AdminFeedback = {
  feedbackId: number;
  feedbackType: AdminFeedbackType;
  targetId: number; // 피드백을 남긴 대상(가이드·답변·안내문 해석)의 번호
  helpful: boolean;
  reasonTags: FeedbackReasonTag[]; // 고른 순서. 도움됐어요면 비어 있다
  comment: string | null;
  createdAt: string;
};

// GET /api/admin/feedbacks 응답 data 중 쓰는 필드
export type AdminFeedbackPage = {
  items: AdminFeedback[];
  totalElements: number;
};

// GET /api/admin/feedbacks 요청 값
export type AdminFeedbackListParams = {
  page: number; // 1~1000
  pageSize: number; // 1~100
  feedbackType?: AdminFeedbackType;
  helpful?: boolean;
};

// 피드백 화면의 숫자 카드와 탭 개수
export type AdminFeedbackSummary = {
  good: number;
  bad: number;
  byType: Record<"ALL" | AdminFeedbackType, number>;
  recentReasonTags: FeedbackReasonTag[];
};

// 오류가 난 곳
export const ADMIN_ERROR_SOURCES = ["INTERNAL", "DATABASE", "FASTAPI", "TOURISM", "GUIDE_GENERATION"] as const;
export type AdminErrorSource = (typeof ADMIN_ERROR_SOURCES)[number];

// GET /api/admin/error-logs 응답의 오류 한 건
export type AdminErrorLog = {
  errorLogId: number;
  createdAt: string;
  requestPath: string;
  httpStatus: number;
  errorCode: string;
  source: AdminErrorSource;
  requestId: string;
  summary: string;
};

// GET /api/admin/error-logs 응답 data 중 쓰는 필드
export type AdminErrorLogPage = {
  items: AdminErrorLog[];
  totalElements: number;
};

// GET /api/admin/error-logs 요청 값
export type AdminErrorLogListParams = {
  page: number; // 1~1000
  pageSize: number; // 1~100
  source?: AdminErrorSource;
};

// 오류 로그 화면의 숫자 카드와 탭 개수
export type AdminErrorLogSummary = {
  total: number;
  recent: AdminErrorLog[];
  bySource: Partial<Record<AdminErrorSource, number>>;
};

export type AdminPlaceSyncOutcome = "COMPLETED" | "PARTIAL_FAILURE" | "FAILED";
export type AdminPlaceSyncStatus = "CREATED" | "UPDATED" | "UNCHANGED" | "FAILED";

// POST /api/admin/places/sync 응답 data
export type AdminPlaceSyncResult = {
  outcome: AdminPlaceSyncOutcome;
  requestedCount: number;
  createdCount: number;
  updatedCount: number;
  unchangedCount: number;
  failedCount: number;
  startedAt: string;
  completedAt: string;
  items: { placeId: string; status: AdminPlaceSyncStatus; errorCode: string | null }[];
};
