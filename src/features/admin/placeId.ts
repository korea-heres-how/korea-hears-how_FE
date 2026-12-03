// 서버 규칙: kto-ko- 뒤에 숫자 1~30자리
const PLACE_ID_PATTERN = /^kto-ko-[0-9]{1,30}$/;

export function isPlaceId(value: string) {
  return PLACE_ID_PATTERN.test(value);
}
