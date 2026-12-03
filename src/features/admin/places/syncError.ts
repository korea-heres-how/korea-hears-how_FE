import { ApiError } from "../../../api/client";

// 동기화 요청 자체가 실패했을 때의 안내 문구
export function syncErrorText(error: unknown) {
  if (!(error instanceof ApiError)) return "동기화하지 못했어요. 잠시 후 다시 시도해주세요.";
  if (error.status === 403) return "동기화를 실행할 권한이 없어요.";
  // 응답을 못 받았을 뿐 서버에서는 처리됐을 수 있는 경우
  if (error.code === "NETWORK_ERROR" || error.status === 504) {
    return "서버의 응답을 받지 못했어요. 일부가 이미 반영됐을 수 있으니 잠시 후 다시 확인해주세요.";
  }
  return error.message;
}
