import { useSyncExternalStore } from "react";
import { findAdminPlace } from "../../api/admin/guides";
import type { AdminGeneration } from "../../api/admin/types";
import { getPlaceNames, subscribePlaceNames } from "./placeNameStore";
import { useRemote } from "./useRemote";

type Place = Pick<AdminGeneration, "placeId" | "language">;

const keyOf = (place: Place) => `${place.placeId}|${place.language}`;

async function loadNames(keys: string[]) {
  const entries = await Promise.all(
    keys.map(async (key) => {
      const [placeId, language] = key.split("|");
      const place = await findAdminPlace(placeId, language);
      return [key, place?.placeName] as const;
    }),
  );
  return new Map(entries);
}

// 가이드에서 먼저 찾고, 가이드가 없는 장소(생성 실패 등)는 장소 검색에서 기억해 둔 이름을 쓴다.
// 생성 이력처럼 장소 ID만 있는 목록에 장소 이름을 붙이는 훅. 이름을 못 찾았거나 아직 찾는 중이면 undefined
export function usePlaceNames(places: Place[] = []) {
  const { data } = useRemote(loadNames, [...new Set(places.map(keyOf))].sort());
  const remembered = useSyncExternalStore(subscribePlaceNames, getPlaceNames);
  return (place: Place) => data?.get(keyOf(place)) || remembered.get(place.placeId);
}
