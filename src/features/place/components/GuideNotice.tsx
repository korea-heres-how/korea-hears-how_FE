// 검수되지 않은 가이드일 때 탭 내용 위에 작게 보여주는 서버 안내 문구
export default function GuideNotice({ isReviewed, notice }: { isReviewed: boolean; notice: string | null }) {
  if (isReviewed || !notice) return null;
  return (
    <p className="mb-[min(0.75rem,12px)] text-[min(0.6875rem,11px)] leading-[min(1.03125rem,16.5px)] text-[rgba(43,33,24,0.45)]">
      {notice}
    </p>
  );
}
