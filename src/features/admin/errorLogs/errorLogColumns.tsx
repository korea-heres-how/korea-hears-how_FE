import type { AdminErrorLog } from "../../../api/admin/types";
import type { DataColumn } from "../components/DataTable";
import HttpStatusBadge from "../components/HttpStatusBadge";
import RowLink from "../components/RowLink";
import { formatDateTime } from "../format";
import SourceTag from "./SourceTag";

// 오류 로그 표의 열. onOpen: 보기 버튼을 눌렀을 때
export function errorLogColumns(onOpen: (log: AdminErrorLog) => void): DataColumn<AdminErrorLog>[] {
  return [
    {
      key: "created",
      header: "발생 시각",
      width: "13%",
      render: (e) => (
        <span className="text-[11.5px] whitespace-nowrap text-[#2B2118]/60">{formatDateTime(e.createdAt)}</span>
      ),
    },
    { key: "status", header: "HTTP 상태", width: "9%", render: (e) => <HttpStatusBadge status={e.httpStatus} /> },
    { key: "source", header: "소스", width: "14%", render: (e) => <SourceTag source={e.source} /> },
    {
      key: "code",
      header: "오류 코드",
      width: "24%",
      render: (e) => (
        <>
          <p className="truncate font-mono text-[11px] leading-[17px] font-semibold text-[#2B2118]/75">{e.errorCode}</p>
          <p className="truncate text-[10.5px] leading-[17px] text-[#2B2118]/40">{e.summary}</p>
        </>
      ),
    },
    {
      key: "path",
      header: "요청 경로",
      width: "31%",
      render: (e) => <p className="truncate font-mono text-[10.5px] text-[#2B2118]/55">{e.requestPath}</p>,
    },
    {
      key: "detail",
      header: "상세",
      width: "9%",
      align: "right",
      render: (e) => (
        <RowLink onClick={() => onOpen(e)} label="보기" ariaLabel={`${e.errorCode} ${e.errorLogId}번 상세 보기`} />
      ),
    },
  ];
}
