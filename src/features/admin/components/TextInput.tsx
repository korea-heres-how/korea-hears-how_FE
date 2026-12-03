import { useId } from "react";

type TextInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  // ID·코드처럼 고정폭 글꼴로 보여줄 값
  mono?: boolean;
};

export default function TextInput({ label, value, onChange, placeholder, error, mono }: TextInputProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block pb-[6px] text-[11px] font-medium text-[#2B2118]/70">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-[38px] w-full rounded-[9px] border bg-[#FBF6EA]/40 px-[13px] text-[12px] text-[#2B2118] outline-none placeholder:text-[#2B2118]/35 focus:border-[#2B2118]/40 ${
          mono ? "font-mono" : ""
        } ${error ? "border-[#B4453A]/70" : "border-[#2B2118]/15"}`}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="pt-[6px] text-[11px] text-[#B4453A]">
          {error}
        </p>
      )}
    </div>
  );
}
