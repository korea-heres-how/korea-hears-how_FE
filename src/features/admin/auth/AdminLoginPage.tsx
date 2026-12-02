import { useCallback, useState } from "react";
import { Navigate } from "react-router";
import { AdminLoginFailedError } from "../../../api/admin/auth";
import type { AdminLoginFailReason } from "../../../api/admin/types";
import ErrorToast from "../../../components/ErrorToast";
import { useT } from "../../../contexts/language";
import AuthLayout from "../../auth/components/AuthLayout";
import PasswordStep from "../../auth/components/PasswordStep";
import { useAdminAuth } from "./adminAuth";
import AdminIdStep from "./AdminIdStep";

// 관리자 로그인: 사용자 로그인과 같은 디자인으로 아이디 → 비밀번호 단계를 거친다.
export default function AdminLoginPage() {
  const { admin, expired, clearExpired, login } = useAdminAuth();
  const t = useT();
  const [step, setStep] = useState<"id" | "password">("id");
  const [loginId, setLoginId] = useState("");
  // 팝업 종류만 저장해서, 언어를 바꾸면 문구도 같이 바뀌게 한다.
  const [failReason, setFailReason] = useState<"" | AdminLoginFailReason>("");
  const closeToast = useCallback(() => {
    setFailReason("");
    clearExpired();
  }, [clearExpired]);

  const failMessages: Record<AdminLoginFailReason, string> = {
    wrong: t("아이디나 비밀번호가 틀렸습니다", "Incorrect ID or password."),
    invalid: t("입력한 내용을 다시 확인해 주세요", "Please check what you entered."),
    tooMany: t("로그인 시도가 너무 많아요. 잠시 후 다시 시도해 주세요.", "Too many attempts. Please try again in a moment."),
    network: t("서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.", "Couldn't reach the server. Check your connection."),
    server: t("로그인하지 못했어요. 잠시 후 다시 시도해 주세요.", "Couldn't log in. Please try again in a moment."),
  };
  const toast = failReason
    ? failMessages[failReason]
    : expired
      ? t("로그인이 만료됐어요. 다시 로그인해 주세요.", "Your session expired. Please log in again.")
      : "";

  const handleLogin = async (password: string) => {
    try {
      await login(loginId, password);
    } catch (e) {
      setFailReason(e instanceof AdminLoginFailedError ? e.reason : "server");
      throw e;
    }
  };

  // 로그인에 성공했거나 이미 로그인한 상태
  if (admin) return <Navigate to="/admin" replace />;

  return (
    <AuthLayout>
      {toast && <ErrorToast message={toast} onClose={closeToast} />}
      {step === "id" ? (
        <AdminIdStep
          initialId={loginId}
          onNext={(value) => {
            setLoginId(value);
            setStep("password");
          }}
        />
      ) : (
        <PasswordStep
          email={loginId}
          backLabel={t("아이디 다시 입력", "Change ID")}
          showLinks={false}
          onBack={() => setStep("id")}
          onLogin={handleLogin}
        />
      )}
    </AuthLayout>
  );
}
