import { useEffect, useState } from "react";

// 값이 delay(ms) 동안 안 바뀌면 그때 돌려준다. (검색어를 칠 때마다 요청하지 않게)
export function useDebounced<T>(value: T, delay = 300) {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return settled;
}
