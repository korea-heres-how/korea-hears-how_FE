import AdminIcon from "../components/AdminIcon";

const NOTES = [
  "이미지·운영시간은 관광 정보 API 기준으로 갱신됩니다.",
  "동기화 후에는 가이드 초안을 다시 생성하는 것을 권장합니다.",
  "실패 항목은 호출 제한이 풀린 뒤 다시 요청해주세요.",
];

// 동기화 전 확인
export default function SyncGuide() {
  return (
    <section className="rounded-[16px] border border-[#2B2118]/10 bg-[#F7EEDF] p-[20px]">
      <h2 className="text-[12.5px] leading-[19px] font-semibold text-[#2B2118]">동기화 전 확인</h2>
      <ul className="flex flex-col gap-[12px] pt-[12px]">
        {NOTES.map((note) => (
          <li key={note} className="flex gap-[9px] text-[11px] leading-[18px] text-[#2B2118]/55">
            <span className="flex h-[18px] shrink-0 items-center text-[#E07A5F]">
              <AdminIcon name="check" size={13} />
            </span>
            {note}
          </li>
        ))}
      </ul>
      <p className="mt-[16px] border-t border-[#2B2118]/10 pt-[14px] text-[10px] leading-[16px] text-[#2B2118]/35">
        요청은 응답에 담긴 항목별 결과로만 확인합니다. 실행 이력은 별도로 저장하지 않습니다.
      </p>
    </section>
  );
}
