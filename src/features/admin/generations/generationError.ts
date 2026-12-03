import { ApiError } from "../../../api/client";

// 초안 생성 요청이 실패했을 때의 안내 문구
export function generationErrorText(error: unknown) {
  if (!(error instanceof ApiError)) return "초안을 생성하지 못했어요. 잠시 후 다시 시도해주세요.";
  if (error.status === 403) return "초안을 생성할 권한이 없어요.";
  // 응답을 못 받았을 뿐 서버에서는 계속 만들고 있을 수 있는 경우
  if (error.code === "NETWORK_ERROR" || error.status === 504) {
    return "서버의 응답을 받지 못했어요. 아직 생성 중일 수 있으니 잠시 후 이력을 새로고침해주세요.";
  }
  return error.message;
}
