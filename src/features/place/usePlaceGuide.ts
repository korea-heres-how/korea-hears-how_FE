import { useEffect, useState } from "react";
import { getPlaceGuide, getPlacePhrases } from "../../api/place/guide";
import type { PlaceGuide, PlacePhrases } from "../../api/place/types";
import type { Language } from "../../contexts/language";

// data가 null이면 공개된 가이드가 없는 장소
export type GuideLoad<T> = { status: "loading" } | { status: "failed" } | { status: "done"; data: T | null };

// 장소·언어별로 불러온다. 장소나 언어가 바뀌면 이전 결과는 바로 감춘다.
function useGuideData<T>(
  fetcher: (placeId: string, language: Language) => Promise<T | null>,
  placeId: string,
  language: Language,
): GuideLoad<T> {
  const key = `${placeId}|${language}`;
  const [loaded, setLoaded] = useState<{ key: string; result: GuideLoad<T> }>();

  useEffect(() => {
    let cancelled = false;
    const done = (result: GuideLoad<T>) => {
      if (!cancelled) setLoaded({ key, result });
    };
    fetcher(placeId, language)
      .then((data) => done({ status: "done", data }))
      .catch((e) => {
        console.error(e);
        done({ status: "failed" });
      });
    return () => {
      cancelled = true;
    };
  }, [fetcher, placeId, language, key]);

  return loaded?.key === key ? loaded.result : { status: "loading" };
}

export function usePlaceGuide(placeId: string, language: Language): GuideLoad<PlaceGuide> {
  return useGuideData(getPlaceGuide, placeId, language);
}

export function usePlacePhrases(placeId: string, language: Language): GuideLoad<PlacePhrases> {
  return useGuideData(getPlacePhrases, placeId, language);
}
