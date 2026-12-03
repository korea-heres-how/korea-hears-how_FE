import { type FormEvent, useState } from "react";
import type { AdminGuideLanguage, AdminPlaceName } from "../../../api/admin/types";
import AdminButton from "../components/AdminButton";
import ChoiceButtons from "../components/ChoiceButtons";
import IconBox from "../components/IconBox";
import PlacePicker from "./PlacePicker";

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
  const [place, setPlace] = useState<AdminPlaceName | null>(null);
  const [language, setLanguage] = useState<AdminGuideLanguage>("ko");
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!place) return;
    setError("");
    setRunning(true);
    const message = await onSubmit(place.placeId, language);
    setRunning(false);
    setError(message);
    if (!message) setPlace(null);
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
      <div className="pt-[18px]">
        <PlacePicker
          selected={place}
          onSelect={(next) => {
            setPlace(next);
            setError("");
          }}
          disabled={running}
        />
      </div>
      <form onSubmit={handleSubmit} className="pt-[16px]">
        <fieldset disabled={running} className="flex min-w-0 flex-col gap-[16px]">
          <ChoiceButtons
            label="언어"
            options={LANGUAGES}
            value={language}
            onChange={(value) => {
              setLanguage(value);
              setError("");
            }}
          />
          {error && (
            <p role="alert" className="text-[11px] leading-[17px] text-[#B4453A]">
              {error}
            </p>
          )}
          <AdminButton
            type="submit"
            icon="sparkles"
            label={running ? "생성 중…" : place ? "초안 생성 요청" : "장소를 먼저 선택해주세요"}
            variant="orange"
            disabled={running || !place}
            fullWidth
          />
        </fieldset>
      </form>
      <p className="pt-[10px] text-[10px] leading-[16px] text-[#2B2118]/35">
        생성에는 시간이 걸릴 수 있습니다. 실패하면 이력에서 원인을 확인하고 잠시 후 다시 시도해주세요.
      </p>
    </section>
  );
}
