import type { ReactNode } from "react";
import { useT } from "../../../contexts/language";
import type { GuideLoad } from "../usePlaceGuide";
import ComingSoon from "./ComingSoon";

type GuideLoadViewProps<T> = {
  load: GuideLoad<T>;
  children: (data: T) => ReactNode;
};

// 행동 가이드·현장 한국어 탭의 불러오는 중 / 실패 / 가이드 없음(준비 중) / 내용
export default function GuideLoadView<T>({ load, children }: GuideLoadViewProps<T>) {
  const t = useT();
  if (load.status === "done") return load.data ? children(load.data) : <ComingSoon />;
  return (
    <p className="py-[min(1.5rem,24px)] text-center text-[min(0.8125rem,13px)] text-[rgba(43,33,24,0.45)]">
      {load.status === "loading"
        ? t("불러오는 중…", "Loading…")
        : t("가이드를 불러오지 못했어요.", "Couldn't load the guide.")}
    </p>
  );
}
