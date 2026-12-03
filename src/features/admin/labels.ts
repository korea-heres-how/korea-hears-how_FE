import type { FeedbackReasonTag } from "../../api/feedback";
import type {
  AdminFeedbackType,
  AdminGenerationStatus,
  AdminGuideLanguage,
  AdminGuideStatus,
  AdminPlaceSyncOutcome,
  AdminPlaceSyncStatus,
  AdminReviewAction,
  AdminUserDetail,
  AdminUserStatus,
} from "../../api/admin/types";
import type { IconName } from "./components/icons";
import type { Tone } from "./types";

// 상태값별 화면 문구와 색. 개요와 각 탭이 같은 값을 쓴다.
export const GUIDE_STATUS: Record<AdminGuideStatus, { label: string; tone: Tone }> = {
  PENDING: { label: "검수 대기", tone: "beige" },
  APPROVED: { label: "승인됨", tone: "green" },
  REJECTED: { label: "반려됨", tone: "red" },
};

export const GUIDE_LANGUAGE: Record<AdminGuideLanguage, string> = { ko: "한국어", en: "English" };

export const REVIEW_ACTION: Record<AdminReviewAction, { label: string; tone: Tone }> = {
  APPROVED: { label: "승인", tone: "green" },
  REJECTED: { label: "반려", tone: "red" },
  EDIT: { label: "편집", tone: "beige" },
  SUPERSEDED: { label: "새 버전으로 교체", tone: "gray" },
};

export const GENERATION_STATUS: Record<AdminGenerationStatus, { label: string; tone: Tone }> = {
  REQUESTED: { label: "진행 중", tone: "beige" },
  SUCCESS: { label: "성공", tone: "green" },
  FAILED: { label: "실패", tone: "red" },
};

export const FEEDBACK_TYPE: Record<AdminFeedbackType, { label: string; icon: IconName }> = {
  GUIDE: { label: "가이드", icon: "book" },
  AI_CHAT: { label: "챗봇", icon: "robot" },
  SIGN_SCAN: { label: "안내문", icon: "document" },
};

// 사용자 앱의 "어떤 점이 아쉬웠나요?" 선택지와 같은 문구
export const FEEDBACK_REASON: Record<FeedbackReasonTag, string> = {
  WRONG_INFO: "잘못된 정보",
  HARD_TO_UNDERSTAND: "이해하기 어려움",
  NOT_MATCH_PLACE: "실제 장소와 다름",
  OTHER: "기타",
};

export const USER_STATUS: Record<AdminUserStatus, { label: string; tone: Tone }> = {
  ACTIVE: { label: "활성", tone: "green" },
  DELETED: { label: "탈퇴", tone: "gray" },
};

export const LOGIN_TYPE: Record<AdminUserDetail["loginType"], string> = { EMAIL: "이메일", GOOGLE: "Google", APPLE: "Apple" };

export const APP_LANGUAGE: Record<AdminUserDetail["appLanguage"], string> = {
  EN: "English",
  KO: "한국어",
  JA: "日本語",
  ZH: "中文",
  ES: "Español",
  FR: "Français",
};

export const SYNC_OUTCOME: Record<AdminPlaceSyncOutcome, { label: string; tone: Tone }> = {
  COMPLETED: { label: "완료", tone: "green" },
  PARTIAL_FAILURE: { label: "일부 실패", tone: "orange" },
  FAILED: { label: "실패", tone: "red" },
};

export const SYNC_ITEM_STATUS: Record<AdminPlaceSyncStatus, { label: string; tone: Tone }> = {
  CREATED: { label: "추가", tone: "green" },
  UPDATED: { label: "갱신", tone: "green" },
  UNCHANGED: { label: "변경 없음", tone: "gray" },
  FAILED: { label: "실패", tone: "red" },
};
