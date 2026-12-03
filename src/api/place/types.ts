import type { NearbyPlace, StatusColor } from "../map/types";
import type { Phrase } from "../phrases";

// 관광지 상세 화면(/place/:id)에서 쓰는 장소 정보 (서버 응답에서 화면에 쓰는 값만 골라 바꾼 것)
export type PlaceDetail = {
  id: string;
  title: string; // 한국어 이름 (없으면 영어 이름)
  titleEn: string; // 영어 이름 (없으면 한국어 이름)
  category: NearbyPlace["category"]; // 지도와 같은 한국어 분류 값
  subcategory: string; // 세부 분류 — 요청한 언어로 온다 (없으면 "")
  status: string; // 운영 상태 문구 — 요청한 언어로 온다
  statusColor: StatusColor;
  position: { lat: number; lng: number } | null; // 거리 계산·작은 지도용. 없으면 둘 다 숨긴다
  overview: string | null; // 소개글 (여러 문단일 수 있다)
  etiquette: string | null; // 카테고리별 예절 한 문장 → "이것만 기억하세요"에 쓴다
  info: {
    location: string; // 주소
    hours: string;
    closed: string;
    admission: string;
    parking: string;
  };
};

// ---- 서버 응답 형태 (LocalizedPlaceScreen) — 화면에서 쓰는 필드만 적어둔다 ----
// action_guide·korean_phrases는 null로 오므로 적지 않는다. 행동 가이드·현장 한국어는 guide.ts의 API로 따로 받는다.
type ScreenText = { text: string; status: "available" | "missing" | "unavailable" };

export type PlaceScreenResponse = {
  header: {
    place_id: string;
    name: { ko: string | null; en: string | null };
    category: { code: string | null; label: string; detail_label: string | null };
    location: { latitude: number; longitude: number } | null;
    business_status: { label: string; color: StatusColor };
    etiquette_preview: string | null;
  };
  overview: string | null;
  basic_info: {
    address: ScreenText;
    opening_hours: ScreenText;
    closed_days: ScreenText;
    admission: ScreenText;
    parking: ScreenText;
  };
};

// ---- 행동 가이드 · 현장 한국어 ----

// 행동 가이드 항목 하나 (title·description은 요청한 언어로 온다)
export type GuideItem = {
  itemId: number;
  title: string;
  description: string | null;
};

// 화면에서 쓰는 행동 가이드
export type PlaceGuide = {
  guideId: number;
  keyPoints: GuideItem[]; // 이것만 기억하세요
  confusions: GuideItem[]; // 여기서 헷갈릴 수 있어요
  steps: GuideItem[]; // 이렇게 하면 돼요
  cautions: GuideItem[]; // 주의하세요
  isReviewed: boolean; // 검수(승인)된 가이드인지. 평가는 승인된 가이드에만 할 수 있다
  notice: string | null; // 미검수 가이드일 때 서버가 주는 안내 문구
};

// 화면에서 쓰는 현장 한국어
export type PlacePhrases = {
  hear: Phrase[]; // 들을 수 있는 말
  say: Phrase[]; // 내가 할 말
  isReviewed: boolean;
  notice: string | null;
};

// GET /api/places/{placeId}/guide 응답 data 중 쓰는 필드 (스웨거의 Item은 실제와 다르다)
// cautions·etiquette·howToUse는 guideSections와 같은 내용이 한 번 더 오는 것이라 쓰지 않는다.
export type PlaceGuideResponse = {
  guideId: number;
  guideSections: {
    section: "KEY_POINT" | "CONFUSION" | "STEP" | "CAUTION";
    items: (GuideItem & { displayOrder: number })[];
  }[];
  isReviewed: boolean;
  notice: string | null;
};

// GET /api/places/{placeId}/phrases 응답 data 중 쓰는 필드 (스웨거의 Phrase는 실제와 다르다)
export type PlacePhrasesResponse = {
  items: {
    phraseId: number;
    phraseKo: string;
    phraseEn: string;
    pronunciation: string;
    category: "HEAR" | "SAY";
    displayOrder: number;
  }[];
  isReviewed: boolean;
  notice: string | null;
};
