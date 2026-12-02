type FilterTabsProps<T extends string> = {
  label: string; // 화면에는 안 보이는 묶음 이름
  tabs: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
};

// 알약 모양 필터 탭: 전체 9 / 검수 대기 4 …
export default function FilterTabs<T extends string>({ label, tabs, value, onChange }: FilterTabsProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-[8px]">
      {tabs.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(tab.value)}
            className={`flex h-[31px] items-center gap-[7px] rounded-full border px-[13px] text-[12px] font-medium whitespace-nowrap ${
              active
                ? "border-[#2B2118] bg-[#2B2118] text-[#F1E6D2]"
                : "border-[#2B2118]/10 bg-white text-[#2B2118]/60 hover:bg-[#2B2118]/5"
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={`flex h-[16px] min-w-[18px] items-center justify-center rounded-full px-[5px] text-[10px] ${
                  active ? "bg-[#F1E6D2]/20" : "bg-[#2B2118]/5 text-[#2B2118]/50"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
