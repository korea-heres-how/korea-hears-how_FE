type ChoiceButtonsProps<T extends string> = {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

// 나란히 놓인 버튼 중 하나를 고르는 입력 (한국어 / English)
export default function ChoiceButtons<T extends string>({ label, options, value, onChange }: ChoiceButtonsProps<T>) {
  return (
    <div role="group" aria-label={label}>
      <p className="pb-[6px] text-[11px] font-medium text-[#2B2118]/70">{label}</p>
      <div className="grid auto-cols-fr grid-flow-col gap-[8px]">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={`h-[38px] rounded-[9px] border text-[11.5px] font-medium ${
                active
                  ? "border-[#2B2118] bg-[#2B2118] text-[#F1E6D2]"
                  : "border-[#2B2118]/10 bg-white text-[#2B2118]/60 hover:bg-[#2B2118]/5"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
