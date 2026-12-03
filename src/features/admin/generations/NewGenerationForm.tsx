import { type FormEvent, useState } from "react";
import type { AdminGuideLanguage } from "../../../api/admin/types";
import AdminButton from "../components/AdminButton";
import ChoiceButtons from "../components/ChoiceButtons";
import IconBox from "../components/IconBox";
import TextInput from "../components/TextInput";
import { isPlaceId } from "../placeId";

const LANGUAGES: { value: AdminGuideLanguage; label: string }[] = [
  { value: "ko", label: "한국어" },
  { value: "en", label: "English" },
];

type NewGenerationFormProps = {
  // 생성 요청. 할 수 없으면 오류 문구를, 성공하면 빈 글자를 돌려준다.
  onSubmit: (placeId: string, language: AdminGuideLanguage) => Promise<string>;
};

// 새 초안 생성 (SUPER_ADMIN 전용)
export default function NewGenerationForm({ onSubmit }: NewGenerationFormProps) {
  const [placeId, setPlaceId] = useState("");
  const [language, setLanguage] = useState<AdminGuideLanguage>("ko");
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const value = placeId.trim();
    if (!value) return setError("장소 ID를 입력해주세요.");
    if (!isPlaceId(value)) return setError("kto-ko-숫자 형식으로 입력해주세요.");
    setError("");
    setRunning(true);
    const message = await onSubmit(value, language);
    setRunning(false);
    setError(message);
    if (!message) setPlaceId("");
  };

  return (
    <section className="rounded-[16px] border border-[#2B2118]/10 bg-white p-[20px]">
      <div className="flex items-center gap-[10px]">
        <IconBox icon="sparkles" tone="orange" />
        <div>
          <h2 className="text-[13px] leading-[19px] font-semibold text-[#2B2118]">새 초안 생성</h2>
          <p className="text-[10.5px] leading-[16px] text-[#2B2118]/40">SUPER_ADMIN 전용</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} noValidate className="pt-[18px]">
        <fieldset disabled={running} className="flex min-w-0 flex-col gap-[16px]">
          <TextInput
            label="장소 ID"
            value={placeId}
            onChange={(value) => {
              setPlaceId(value);
              setError("");
            }}
            placeholder="kto-ko-1797757"
            error={error || undefined}
            mono
          />
          <ChoiceButtons
            label="언어"
            options={LANGUAGES}
            value={language}
            onChange={(value) => {
              setLanguage(value);
              setError("");
            }}
          />
          <AdminButton type="submit" icon="sparkles" label={running ? "생성 중…" : "초안 생성 요청"} variant="orange" disabled={running} fullWidth />
        </fieldset>
      </form>
      <p className="pt-[10px] text-[10px] leading-[16px] text-[#2B2118]/35">
        생성에는 시간이 걸릴 수 있습니다. 실패하면 이력에서 원인을 확인하고 잠시 후 다시 시도해주세요.
      </p>
    </section>
  );
}
