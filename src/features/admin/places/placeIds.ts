import { isPlaceId } from "../placeId";

// 서버가 한 번에 받는 최대 개수
export const MAX_PLACES = 5;

// 입력한 글을 장소 ID 목록으로 나눈다. (줄바꿈·쉼표·띄어쓰기로 구분, 같은 ID는 한 번만)
export function parsePlaceIds(text: string) {
  return [...new Set(text.split(/[\s,]+/).filter(Boolean))];
}

// 실행할 수 없으면 이유, 할 수 있으면 빈 글자
export function placeIdsError(ids: string[]) {
  const invalid = ids.filter((id) => !isPlaceId(id));
  if (invalid.length > 0) return `kto-ko-숫자 형식이 아닌 값이 있어요: ${invalid.join(", ")}`;
  if (ids.length > MAX_PLACES) return `한 번에 최대 ${MAX_PLACES}곳까지 요청할 수 있어요.`;
  return "";
}
