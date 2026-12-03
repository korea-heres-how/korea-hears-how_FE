// 지도 헤더의 카테고리 탭
export const CATEGORIES = ["전체", "관광지", "문화시설", "음식점", "시장", "카페"] as const;
export type Category = (typeof CATEGORIES)[number];
