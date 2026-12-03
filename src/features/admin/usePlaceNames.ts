import { findAdminPlace } from "../../api/admin/guides";
import type { AdminGeneration } from "../../api/admin/types";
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

// 생성 이력처럼 장소 ID만 있는 목록에 장소 이름을 붙이는 훅. 이름을 못 찾았거나 아직 찾는 중이면 undefined
export function usePlaceNames(places: Place[] = []) {
  const { data } = useRemote(loadNames, [...new Set(places.map(keyOf))].sort());
  return (place: Place) => data?.get(keyOf(place)) || undefined;
}
