import type { AdminPlaceName } from "../../api/admin/types";

// 장소 검색에서 받은 이름을 이 브라우저에 기억해 둔다. (장소 ID → 이름)
// 생성에 실패한 장소는 가이드가 없어서 서버에서 ID로 이름을 찾을 방법이 없기 때문이다.
// 생성 이력 응답에 장소명이 생기면 지운다.
const STORAGE_KEY = "admin-place-names";
const MAX_NAMES = 1000;

let names = load();
const listeners = new Set<() => void>();

function load(): ReadonlyMap<string, string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(saved)) return new Map();
    return new Map(
      saved.filter((e): e is [string, string] => Array.isArray(e) && typeof e[0] === "string" && typeof e[1] === "string"),
    );
  } catch {
    return new Map();
  }
}

export function rememberPlaceNames(places: AdminPlaceName[]) {
  if (places.length === 0) return;
  // 최근에 본 이름이 뒤로 가게 다시 넣고, 너무 많으면 오래된 것부터 버린다.
  const next = new Map(names);
  for (const place of places) {
    next.delete(place.placeId);
    next.set(place.placeId, place.name);
  }
  names = new Map([...next].slice(-MAX_NAMES));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...names]));
  } catch {
    // 저장하지 못해도 이 화면에서는 쓸 수 있다.
  }
  listeners.forEach((listener) => listener());
}

export const getPlaceNames = () => names;

export function subscribePlaceNames(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
