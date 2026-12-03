import { useId } from "react";

type TextAreaProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  // 주면 글자 수(12/500)를 보여주고 그 이상 입력되지 않는다.
  maxLength?: number;
  error?: string;
  // 카드 제목이 라벨 역할을 하면 라벨을 화면에서 숨긴다.
  hideLabel?: boolean;
  // ID·코드처럼 고정폭 글꼴로 보여줄 값
  mono?: boolean;
};

export default function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  maxLength,
  error,
  hideLabel = false,
  mono = false,
}: TextAreaProps) {
  const id = useId();
  return (
    <div>
      <div className={hideLabel ? "sr-only" : "flex items-center justify-between pb-[6px]"}>
        <label htmlFor={id} className="text-[11px] font-medium text-[#2B2118]/70">
          {label}
        </label>
        {maxLength !== undefined && (
          <span className="text-[10.5px] text-[#2B2118]/35">
            {value.length}/{maxLength}
          </span>
        )}
      </div>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`block w-full resize-y rounded-[10px] border bg-[#FBF6EA]/40 px-[13px] py-[10px] text-[12px] leading-[20px] text-[#2B2118] outline-none placeholder:text-[#2B2118]/35 focus:border-[#2B2118]/40 ${
          mono ? "font-mono" : ""
        } ${
          error ? "border-[#B4453A]/70" : "border-[#2B2118]/15"
        }`}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="pt-[6px] text-[11px] text-[#B4453A]">
          {error}
        </p>
      )}
    </div>
  );
}
