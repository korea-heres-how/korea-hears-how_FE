import type { AdminErrorLog } from "../../../api/admin/types";
import DescriptionList from "../components/DescriptionList";
import HttpStatusBadge from "../components/HttpStatusBadge";
import SideDrawer from "../components/SideDrawer";
import { formatDateTime } from "../format";
import SourceTag from "./SourceTag";

// 오류 상세 창. 상세 API가 따로 없어서 목록에서 받은 값을 보여준다.
export default function ErrorLogDrawer({ log, onClose }: { log: AdminErrorLog; onClose: () => void }) {
  return (
    <SideDrawer title="오류 상세" onClose={onClose}>
      <HttpStatusBadge status={log.httpStatus} />
      <p className="pt-[12px] font-mono text-[13px] leading-[20px] font-semibold break-all">{log.errorCode}</p>
      <p className="mt-[10px] mb-[8px] rounded-[9px] bg-[#FBF6EA] px-[12px] py-[10px] text-[12px] leading-[19px] break-words whitespace-pre-line text-[#2B2118]/70">
        {log.summary}
      </p>
      <DescriptionList
        items={[
          { label: "로그 번호", value: log.errorLogId },
          { label: "발생 시각", value: formatDateTime(log.createdAt) },
          { label: "소스", value: <SourceTag source={log.source} /> },
          { label: "HTTP 상태", value: log.httpStatus },
          { label: "요청 경로", value: <span className="font-mono text-[11px] break-all">{log.requestPath}</span> },
          { label: "요청 ID", value: <span className="font-mono text-[11px] break-all">{log.requestId}</span> },
        ]}
      />
    </SideDrawer>
  );
}
