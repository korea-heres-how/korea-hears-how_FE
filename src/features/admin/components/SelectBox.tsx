import AdminIcon from "./AdminIcon";

type SelectBoxProps<T extends string> = {
  label: string; // 화면에는 안 보이는 이름
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

export default function SelectBox<T extends string>({ label, options, value, onChange }: SelectBoxProps<T>) {
  return (
    <div className="relative w-full md:w-auto">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="h-[36px] w-full appearance-none rounded-[9px] border border-[#2B2118]/10 bg-white pr-[34px] pl-[16px] text-[12px] text-[#2B2118]/70 outline-none focus:border-[#2B2118]/40"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <AdminIcon
        name="chevronRight"
        size={14}
        className="pointer-events-none absolute top-1/2 right-[11px] -translate-y-1/2 rotate-90 text-[#2B2118]/60"
      />
    </div>
  );
}
