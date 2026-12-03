// 저장·요청 결과를 알려주는 한 줄 안내
export default function Notice({ children }: { children: string }) {
  return (
    <p role="status" className="rounded-[10px] bg-[#E7DCC6]/60 px-[16px] py-[10px] text-[12px] leading-[18px] text-[#2B2118]/70">
      {children}
    </p>
  );
}
