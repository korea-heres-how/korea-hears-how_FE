import { useSearchParams } from "react-router";

// 목록 탭의 필터·검색어·페이지를 주소에 두는 훅.
// → 상세에 갔다가 돌아오거나 새로고침해도 유지된다.
export function useListParams() {
  const [params, setParams] = useSearchParams();

  // 주소의 값이 선택지에 있으면 그 값, 아니면 "ALL"
  const getOption = <T extends string>(key: string, options: { value: T }[]): T | "ALL" =>
    options.find((o) => o.value === params.get(key))?.value ?? "ALL";

  // 필터를 바꾸면 1페이지로 돌아간다. 기본값("ALL"·빈 글자)은 주소에서 뺀다.
  const setFilter = (key: string, value: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === "" || value === "ALL") next.delete(key);
        else next.set(key, value);
        next.delete("page");
        return next;
      },
      { replace: true },
    );
  };

  const setPage = (value: number) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value <= 1) next.delete("page");
      else next.set("page", String(value));
      return next;
    });
  };

  // 주소의 page. 이상한 값이면 1
  const getPage = () => Math.max(1, Math.floor(Number(params.get("page"))) || 1);

  // (예시 데이터용) 전체 줄에서 지금 페이지만 잘라낸다. 주소의 page가 이상하거나 범위를 넘으면 있는 페이지로 맞춘다.
  const paginate = <T>(rows: T[], pageSize: number) => {
    const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
    const page = Math.min(getPage(), totalPages);
    return { page, rows: rows.slice((page - 1) * pageSize, page * pageSize) };
  };

  return { getText: (key: string) => params.get(key) ?? "", getOption, getPage, setFilter, setPage, paginate };
}
