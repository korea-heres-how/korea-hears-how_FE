import { type FormEvent, type ReactNode, useId, useState } from "react";
import { PLACE_SEARCH_MAX, searchAdminPlaceNames } from "../../../api/admin/places";
import type { AdminPlaceName } from "../../../api/admin/types";
import { ApiError } from "../../../api/client";
import { toCategory } from "../../../api/map/nearby";
import AdminButton from "../components/AdminButton";
import { rememberPlaceNames } from "../placeNameStore";
import { useRemote } from "../useRemote";

const KEYWORD_MAX = 100;

type PlacePickerProps = {
  selected: AdminPlaceName | null;
  onSelect: (place: AdminPlaceName | null) => void;
  disabled: boolean;
};

// 검색 전이면 요청하지 않는다.
const loadPlaces = async (keyword: string) => {
  if (!keyword) return [];
  const places = await searchAdminPlaceNames(keyword);
  rememberPlaceNames(places);
  return places;
};

// 장소명으로 검색해서 한 곳을 고르는 입력
// 외부 관광정보 서버의 호출 한도가 있어서 글자마다 찾지 않고 검색을 눌렀을 때만 찾는다.
export default function PlacePicker({ selected, onSelect, disabled }: PlacePickerProps) {
  const inputId = useId();
  const [text, setText] = useState("");
  const [keyword, setKeyword] = useState("");
  const { data, error, loading, reload } = useRemote(loadPlaces, keyword);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const next = text.trim();
    if (!next || loading) return;
    if (next === keyword) reload();
    else setKeyword(next);
  };

  if (selected) {
    return (
      <div>
        <p className="pb-[6px] text-[11px] font-medium text-[#2B2118]/70">장소</p>
        <div className="flex items-center justify-between gap-[10px] rounded-[9px] border border-[#2B2118]/15 bg-[#FBF6EA]/40 px-[13px] py-[9px]">
          <PlaceText place={selected} />
          <button
            type="button"
            disabled={disabled}
            onClick={() => onSelect(null)}
            className="shrink-0 text-[11px] font-medium text-[#2B2118]/55 hover:text-[#2B2118] disabled:opacity-40"
          >
            다시 선택
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSearch}>
        <label htmlFor={inputId} className="block pb-[6px] text-[11px] font-medium text-[#2B2118]/70">
          장소명
        </label>
        <div className="flex gap-[8px]">
          <input
            id={inputId}
            type="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="경복궁"
            maxLength={KEYWORD_MAX}
            autoComplete="off"
            className="h-[38px] min-w-0 flex-1 rounded-[9px] border border-[#2B2118]/15 bg-[#FBF6EA]/40 px-[13px] text-[12px] text-[#2B2118] outline-none placeholder:text-[#2B2118]/35 focus:border-[#2B2118]/40"
          />
          <AdminButton type="submit" icon="search" label="검색" disabled={!text.trim() || loading} />
        </div>
      </form>

      {keyword && (
        <div aria-live="polite" className="pt-[8px]">
          {loading ? (
            <Message>검색 중…</Message>
          ) : !data ? (
            <Message isError>{searchErrorText(error)}</Message>
          ) : data.length === 0 ? (
            <Message>“{keyword}” 검색 결과가 없어요.</Message>
          ) : (
            <>
              <ul
                aria-label="검색 결과"
                className="max-h-[260px] divide-y divide-[#2B2118]/10 overflow-y-auto rounded-[9px] border border-[#2B2118]/10"
              >
                {data.map((place) => (
                  <li key={place.placeId}>
                    <button
                      type="button"
                      onClick={() => onSelect(place)}
                      className="block w-full px-[13px] py-[9px] text-left hover:bg-[#2B2118]/5"
                    >
                      <PlaceText place={place} />
                    </button>
                  </li>
                ))}
              </ul>
              {data.length >= PLACE_SEARCH_MAX && (
                <Message>최대 {PLACE_SEARCH_MAX}곳까지 보여줘요. 찾는 곳이 없으면 더 자세히 검색해주세요.</Message>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function PlaceText({ place }: { place: AdminPlaceName }) {
  const category = toCategory(place.category);
  // 아는 분류 코드(attraction 등)면 한국어로, 아니면 서버 값을 그대로 보여준다.
  const categoryText = category === "기타" ? place.category : category;
  return (
    <span className="block min-w-0">
      <span className="block text-[12px] leading-[18px] font-medium break-words text-[#2B2118]">{place.name}</span>
      {/* 이름이 같은 장소를 구분할 수 있게 ID도 작게 보여준다. */}
      <span className="block text-[10.5px] leading-[16px] text-[#2B2118]/40">
        {categoryText && `${categoryText} · `}
        <span className="font-mono">{place.placeId}</span>
      </span>
    </span>
  );
}

function Message({ children, isError = false }: { children: ReactNode; isError?: boolean }) {
  return (
    <p className={`py-[6px] text-[11px] leading-[17px] ${isError ? "text-[#B4453A]" : "text-[#2B2118]/45"}`}>{children}</p>
  );
}

function searchErrorText(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 403) return "장소를 검색할 권한이 없어요.";
    if (error.code === "NETWORK_ERROR") return "서버에 연결하지 못했어요. 인터넷 연결을 확인해주세요.";
    if (error.status === 429) return "검색 요청이 많아요. 잠시 후 다시 시도해주세요.";
  }
  return "장소를 검색하지 못했어요. 잠시 후 다시 시도해주세요.";
}
