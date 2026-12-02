import { type FormEvent, useState } from "react";
import { useT } from "../../../contexts/language";
import AuthField from "../../auth/components/AuthField";
import {
  descriptionClassName,
  inputClassName,
  primaryButtonClassName,
  subtitleClassName,
  titleClassName,
} from "../../auth/components/authStyles";

// 서버 규칙: 영문·숫자로 시작, 영문·숫자·.·_·- 로 3~30자
const LOGIN_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{2,29}$/;

type AdminIdStepProps = {
  initialId: string;
  onNext: (loginId: string) => void;
};

// 관리자 로그인 1단계: 아이디 입력 (사용자 로그인의 이메일 단계와 같은 디자인)
export default function AdminIdStep({ initialId, onNext }: AdminIdStepProps) {
  const t = useT();
  const [loginId, setLoginId] = useState(initialId);
  // 오류 종류만 저장해서, 언어를 바꾸면 오류 문구도 같이 바뀌게 한다.
  const [error, setError] = useState<"" | "empty" | "invalid">("");
  const errorMessage =
    error === "empty"
      ? t("아이디를 입력해주세요.", "Please enter your ID.")
      : error === "invalid"
        ? t("올바른 아이디 형식이 아니에요.", "Please enter a valid ID.")
        : "";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = loginId.trim();
    if (!value) return setError("empty");
    if (!LOGIN_ID_PATTERN.test(value)) return setError("invalid");
    onNext(value);
  };

  return (
    <div>
      <h1 className={titleClassName}>{t("관리자 로그인", "Admin login")}</h1>
      <p className={subtitleClassName}>{t("Admin login", "관리자 로그인")}</p>
      <p className={`pt-[min(0.75rem,12px)] ${descriptionClassName}`}>
        {t(
          <>
            관리자 아이디를 입력하면 다음 단계에서
            <br />
            비밀번호를 입력할 수 있어요.
          </>,
          "Enter your admin ID, then you can enter your password on the next step.",
        )}
      </p>

      <form onSubmit={handleSubmit} noValidate className="pt-[min(1.75rem,28px)]">
        <AuthField label={t("아이디 · ID", "ID")} error={errorMessage}>
          <input
            type="text"
            value={loginId}
            onChange={(e) => {
              setLoginId(e.target.value);
              if (error) setError("");
            }}
            placeholder="admin01"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={!!error}
            className={inputClassName(!!error)}
          />
        </AuthField>
        <div className="pt-[min(1rem,16px)]">
          <button type="submit" className={primaryButtonClassName}>
            {t("다음", "Next")}
          </button>
        </div>
      </form>
    </div>
  );
}
