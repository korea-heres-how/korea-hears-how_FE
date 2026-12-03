// 서버가 받는 가장 큰 page
export const MAX_PAGE = 1000;

// 목록 한 페이지를 불러온다. 주소의 page가 마지막 페이지를 넘으면 마지막 페이지를 불러온다.
export async function loadPage<P extends { page: number; pageSize: number }, T extends { totalElements: number }>(
  fetchPage: (params: P) => Promise<T>,
  params: P,
) {
  const page = Math.min(params.page, MAX_PAGE);
  const result = await fetchPage({ ...params, page });
  const lastPage = Math.min(MAX_PAGE, Math.max(1, Math.ceil(result.totalElements / params.pageSize)));
  if (page <= lastPage) return { ...result, page };
  return { ...(await fetchPage({ ...params, page: lastPage })), page: lastPage };
}
