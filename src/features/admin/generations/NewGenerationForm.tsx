import { type FormEvent, useState } from "react";
import AdminButton from "../components/AdminButton";
import ChoiceButtons from "../components/ChoiceButtons";
import IconBox from "../components/IconBox";
import TextInput from "../components/TextInput";

// 서버 규칙: kto-ko- 뒤에 숫자 1~30자리
const PLACE_ID_PATTERN = /^kto-ko-[0-9]{1,30}$/;

const LANGUAGES = [
  { value: "한국어", label: "한국어" },
  { value: "English", label: "English" },
];

type NewGenerationFormProps = {
  // 생성 요청. 할 수 없으면 오류 문구를, 성공하면 빈 글자를 돌려준다.
  onSubmit: (placeId: string, language: string) => string;
};

// 새 초안 생성 (SUPER_ADMIN 전용)
export default function NewGenerationForm({ onSubmit }: NewGenerationFormProps) {
  const [placeId, setPlaceId] = useState("");
  const [language, setLanguage] = useState("한국어");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = placeId.trim();
    if (!value) return setError("장소 ID를 입력해주세요.");
    if (!PLACE_ID_PATTERN.test(value)) return setError("kto-ko-숫자 형식으로 입력해주세요.");
    const message = onSubmit(value, language);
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
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[16px] pt-[18px]">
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
        <AdminButton type="submit" icon="sparkles" label="초안 생성 요청" variant="orange" fullWidth />
      </form>
      <p className="pt-[10px] text-[10px] leading-[16px] text-[#2B2118]/35">
        생성에 실패하면 503 GUIDE_GENERATION_UNAVAILABLE 이 반환될 수 있습니다. 잠시 후 다시 시도해주세요.
      </p>
    </section>
  );
}
