type PlaceLabelProps = {
  name?: string; // 못 찾았으면 없음
  placeId: string;
};

// 장소명 + 아래에 작은 장소 ID
export default function PlaceLabel({ name, placeId }: PlaceLabelProps) {
  return (
    <>
      <p className={`truncate text-[12px] leading-[18px] ${name ? "font-semibold text-[#2B2118]" : "text-[#2B2118]/40"}`}>
        {name ?? "장소명 없음"}
      </p>
      <p className="truncate font-mono text-[10.5px] leading-[17px] text-[#2B2118]/40">{placeId}</p>
    </>
  );
}
