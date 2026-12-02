import AdminIcon from "../../components/AdminIcon";

const ITEMS = [
  "장소 위치와 운영 시간이 사실과 일치한다",
  "번역이 자연스럽고 의미가 정확하다",
  "안전·예절 안내가 포함되어 있다",
  "광고성 표현이나 과장이 없다",
];

// 검토 체크리스트. 어디에도 저장하지 않고 화면을 떠나면 지워진다.
export default function ReviewChecklist() {
  return (
    <section className="rounded-[16px] border border-[#2B2118]/10 bg-white p-[20px]">
      <h2 className="flex items-center gap-[8px] text-[13px] leading-[20px] font-semibold text-[#2B2118]">
        <AdminIcon name="checklist" size={14} className="text-[#2B2118]/45" />
        검토 체크리스트
      </h2>
      <p className="pt-[2px] text-[10.5px] leading-[16px] text-[#2B2118]/40">화면에서만 유지되는 메모용 목록입니다.</p>
      <ul className="flex flex-col gap-[8px] pt-[12px]">
        {ITEMS.map((item) => (
          <li key={item}>
            <label className="flex cursor-pointer items-center gap-[8px] text-[11.5px] leading-[18px] text-[#2B2118]/65">
              <input type="checkbox" className="size-[15px] shrink-0 accent-[#4E9179]" />
              {item}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
