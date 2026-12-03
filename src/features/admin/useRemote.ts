import { useEffect, useState } from "react";

// 관리자 조회 API를 불러오는 훅. params가 바뀌면 다시 부르고, 늦게 온 예전 응답은 버린다.
// - fetcher는 컴포넌트 밖에 있는 함수여야 한다. (매번 새로 만들면 계속 다시 부른다)
// - data: 새로 불러오는 동안에는 직전 값이 남는다. loading으로 구분한다.
export function useRemote<P, T>(fetcher: (params: P) => Promise<T>, params: P) {
  const key = JSON.stringify(params);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ id: string; data?: T; error?: unknown }>({ id: "" });
  const id = `${attempt}|${key}`;

  useEffect(() => {
    let ignore = false;
    fetcher(JSON.parse(key) as P).then(
      (data) => {
        if (!ignore) setResult({ id, data });
      },
      (error: unknown) => {
        if (!ignore) setResult({ id, error });
      },
    );
    return () => {
      ignore = true;
    };
  }, [fetcher, key, id]);

  const loading = result.id !== id;
  return {
    data: result.data,
    error: loading ? undefined : result.error,
    loading,
    reload: () => setAttempt((n) => n + 1),
  };
}
