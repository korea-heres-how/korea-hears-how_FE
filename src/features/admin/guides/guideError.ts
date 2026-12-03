import { ApiError } from "../../../api/client";

// 가이드 저장·검수가 실패했을 때의 안내 문구. action: "저장" | "승인" | "반려"
export function guideErrorText(error: unknown, action: string) {
  if (error instanceof ApiError) {
    if (error.status === 403) return `${action} 권한이 없어요.`;
    if (error.status === 409) {
      return `${error.message} 다른 곳에서 먼저 바뀌었을 수 있어요. 최신 내용을 불러온 뒤 다시 시도해주세요.`;
    }
    if (error.code === "NETWORK_ERROR") {
      return "서버의 응답을 받지 못했어요. 이미 반영됐을 수 있으니 최신 내용을 확인해주세요.";
    }
    if (error.status === 400 || error.status === 404) return error.message;
  }
  return `${action}하지 못했어요. 잠시 후 다시 시도해주세요.`;
}
