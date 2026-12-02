import AdminIcon from "./AdminIcon";

type PaginationProps = {
  page: number; // 1부터
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
};

// 한 번에 보여줄 페이지 번호 개수
const WINDOW = 5;

const BUTTON = "flex size-[32px] items-center justify-center rounded-[8px] border text-[12px]";
const IDLE =
  "border-[#2B2118]/10 bg-white text-[#2B2118]/60 hover:bg-[#2B2118]/5 disabled:cursor-default disabled:text-[#2B2118]/25 disabled:hover:bg-white";

// "9건 중 1–7 표시" + 페이지 번호
export default function Pagination({ page, pageSize, total, onChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const first = Math.max(1, Math.min(page - Math.floor(WINDOW / 2), totalPages - WINDOW + 1));
  const pages = Array.from({ length: Math.min(WINDOW, totalPages) }, (_, i) => first + i);
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-col gap-[12px] md:flex-row md:items-center md:justify-between">
      <p className="text-[11.5px] text-[#2B2118]/50">{total === 0 ? "0건" : `${total}건 중 ${from}–${to} 표시`}</p>
      <nav aria-label="페이지 이동" className="flex gap-[4px]">
        <button
          type="button"
          aria-label="이전 페이지"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className={`${BUTTON} ${IDLE}`}
        >
          <AdminIcon name="chevronRight" className="rotate-180" />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            aria-current={p === page ? "page" : undefined}
            onClick={() => onChange(p)}
            className={`${BUTTON} ${p === page ? "border-[#2B2118] bg-[#2B2118] text-[#F1E6D2]" : IDLE}`}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          aria-label="다음 페이지"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          className={`${BUTTON} ${IDLE}`}
        >
          <AdminIcon name="chevronRight" />
        </button>
      </nav>
    </div>
  );
}
