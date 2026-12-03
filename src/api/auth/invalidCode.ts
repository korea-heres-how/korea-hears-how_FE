import { ApiError } from "../client";
import type { InvalidCodeReason } from "./types";

// 비밀번호 찾기 / 회원가입에서 인증번호 확인에 실패했을 때 던지는 오류. reason: 틀림·만료·시도 초과 (types.ts)
export class InvalidCodeError extends Error {
  reason: InvalidCodeReason;

  constructor(reason: InvalidCodeReason) {
    super("인증번호가 올바르지 않아요");
    this.name = "InvalidCodeError";
    this.reason = reason;
  }
}

// 인증번호 문제로 실패한 응답이면 InvalidCodeError로 바꾸고, 그 밖의 오류는 그대로 돌려준다.
export function toCodeError(e: unknown): unknown {
  if (e instanceof ApiError) {
    if (e.code === "VERIFICATION_INVALID") return new InvalidCodeError("wrong");
    if (e.code === "VERIFICATION_EXPIRED") return new InvalidCodeError("expired");
    if (e.code === "VERIFICATION_ATTEMPTS_EXCEEDED") return new InvalidCodeError("tooMany");
  }
  return e;
}
