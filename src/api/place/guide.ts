import type { Language } from "../../contexts/language";
import { ApiError, apiRequest } from "../client";
import type { GuideItem, PlaceGuide, PlaceGuideResponse, PlacePhrases, PlacePhrasesResponse } from "./types";

// 공개할 수 있는 가이드가 없으면(404 GUIDE_NOT_AVAILABLE) null로 바꾼다. 다른 오류는 그대로 던진다.
async function orNull<T>(request: Promise<T>): Promise<T | null> {
  try {
    return await request;
  } catch (e) {
    if (e instanceof ApiError && e.code === "GUIDE_NOT_AVAILABLE") return null;
    throw e;
  }
}

// GET /api/places/{placeId}/guide?language (현재 승인된 행동 가이드. 없으면 null)
// 서버 설정에 따라 승인본이 없을 때 미검수 가이드가 올 수 있다. (isReviewed: false)
export async function getPlaceGuide(placeId: string, language: Language): Promise<PlaceGuide | null> {
  const data = await orNull(
    apiRequest<PlaceGuideResponse>(`/api/places/${encodeURIComponent(placeId)}/guide`, { query: { language } }),
  );
  if (!data) return null;

  const itemsOf = (section: PlaceGuideResponse["guideSections"][number]["section"]): GuideItem[] =>
    data.guideSections
      .filter((s) => s.section === section)
      .flatMap((s) => s.items)
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map(({ itemId, title, description }) => ({ itemId, title, description }));

  return {
    guideId: data.guideId,
    keyPoints: itemsOf("KEY_POINT"),
    confusions: itemsOf("CONFUSION"),
    steps: itemsOf("STEP"),
    cautions: itemsOf("CAUTION"),
    isReviewed: data.isReviewed,
    notice: data.notice,
  };
}

// GET /api/places/{placeId}/phrases?language (승인된 가이드의 현장 한국어. 없으면 null)
export async function getPlacePhrases(placeId: string, language: Language): Promise<PlacePhrases | null> {
  const data = await orNull(
    apiRequest<PlacePhrasesResponse>(`/api/places/${encodeURIComponent(placeId)}/phrases`, { query: { language } }),
  );
  if (!data) return null;

  const phrasesOf = (category: "HEAR" | "SAY") =>
    data.items
      .filter((item) => item.category === category)
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map((item) => ({
        id: `place-${item.phraseId}`,
        korean: item.phraseKo,
        romanization: item.pronunciation,
        english: item.phraseEn,
        saveTarget: { sourceType: "PLACE_GUIDE" as const, sourceId: item.phraseId },
      }));

  return { hear: phrasesOf("HEAR"), say: phrasesOf("SAY"), isReviewed: data.isReviewed, notice: data.notice };
}
