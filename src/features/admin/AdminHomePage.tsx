import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAdminMe } from "../../api/admin/auth";
import type { AdminMe } from "../../api/admin/types";
import { useT } from "../../contexts/language";
import AuthLayout from "../auth/components/AuthLayout";
import {
  descriptionClassName,
  primaryButtonClassName,
  subtitleClassName,
  titleClassName,
} from "../auth/components/authStyles";
import { useAdminAuth } from "./auth/adminAuth";

// 로그인 확인용 임시 화면. 대시보드를 만들면 바꾼다.
export default function AdminHomePage() {
  const { admin, signOut } = useAdminAuth();
  const t = useT();
  const [me, setMe] = useState<AdminMe | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let ignore = false;
    getAdminMe()
      .then((data) => {
        if (!ignore) setMe(data);
      })
      .catch(() => {
        if (!ignore) setFailed(true);
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <AuthLayout>
      <h1 className={titleClassName}>{t("관리자", "Admin")}</h1>
      <p className={subtitleClassName}>{me ? `${me.name} (${me.loginId}) · ${me.role}` : admin?.role}</p>
      {failed && (
        <p role="alert" className={`pt-[min(0.75rem,12px)] ${descriptionClassName}`}>
          {t("관리자 정보를 불러오지 못했어요. 새로고침해 주세요.", "Couldn't load your info. Please refresh.")}
        </p>
      )}
      <div className="pt-[min(1.75rem,28px)]">
        <button type="button" onClick={signOut} className={primaryButtonClassName}>
          {t("로그아웃", "Log out")}
        </button>
      </div>
      <Link to="/" className={`block pt-[min(1rem,16px)] text-center underline ${descriptionClassName}`}>
        {t("사용자 앱으로 돌아가기", "Back to the app")}
      </Link>
    </AuthLayout>
  );
}
