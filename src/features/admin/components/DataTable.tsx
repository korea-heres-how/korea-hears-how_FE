import type { ReactNode } from "react";

export type DataColumn<T> = {
  key: string;
  header: string;
  // 열 너비 비율 (예: "34%")
  width?: string;
  align?: "left" | "right";
  render: (row: T) => ReactNode;
};

type DataTableProps<T> = {
  caption: string; // 화면에는 안 보이는 표 이름
  columns: DataColumn<T>[];
  rows: T[];
  getKey: (row: T) => string | number;
  emptyText: string;
  // 화면이 이보다 좁으면 표만 가로로 스크롤된다.
  minWidth?: number;
};

export default function DataTable<T>({ caption, columns, rows, getKey, emptyText, minWidth = 860 }: DataTableProps<T>) {
  if (rows.length === 0) {
    return <p className="px-[20px] py-[64px] text-center text-[12px] text-[#2B2118]/45">{emptyText}</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full table-fixed border-collapse text-left" style={{ minWidth }}>
        <caption className="sr-only">{caption}</caption>
        <colgroup>
          {columns.map((c) => (
            <col key={c.key} style={{ width: c.width }} />
          ))}
        </colgroup>
        <thead>
          <tr className="border-b border-[#2B2118]/10">
            {columns.map((c, i) => (
              <th
                key={c.key}
                scope="col"
                className={`h-[37px] px-[12px] text-[11px] font-normal text-[#2B2118]/45 ${c.align === "right" ? "text-right" : ""} ${i === 0 ? "pl-[20px]" : ""} ${i === columns.length - 1 ? "pr-[20px]" : ""}`}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#2B2118]/5">
          {rows.map((row) => (
            <tr key={getKey(row)} className="h-[65px] hover:bg-[#2B2118]/[0.02]">
              {columns.map((c, i) => (
                <td
                  key={c.key}
                  className={`px-[12px] py-[10px] ${c.align === "right" ? "text-right" : ""} ${i === 0 ? "pl-[20px]" : ""} ${i === columns.length - 1 ? "pr-[20px]" : ""}`}
                >
                  {c.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
