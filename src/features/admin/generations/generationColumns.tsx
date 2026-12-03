import type { AdminGeneration } from "../../../api/admin/types";
import Badge from "../components/Badge";
import type { DataColumn } from "../components/DataTable";
import LanguageTag from "../components/LanguageTag";
import { formatDateTime, formatSeconds } from "../format";
import { GENERATION_STATUS, GUIDE_LANGUAGE } from "../labels";
import { durationSeconds } from "./duration";

// AI 생성 이력 표의 열
export const generationColumns = (
  placeName: (g: AdminGeneration) => string | undefined,
): DataColumn<AdminGeneration>[] => [
  {
    key: "place",
    header: "장소",
    width: "48%",
    render: (g) => (
      <>
        <p className="truncate text-[12px] leading-[18px] font-semibold text-[#2B2118]">{placeName(g) ?? g.placeId}</p>
        {placeName(g) && (
          <p className="truncate font-mono text-[10.5px] leading-[17px] text-[#2B2118]/40">{g.placeId}</p>
        )}
        {g.errorCode && (
          <p className="pt-[2px] text-[10.5px] leading-[16px] break-words text-[#B4453A]">
            {g.errorCode}
          </p>
        )}
      </>
    ),
  },
  { key: "language", header: "언어", width: "11%", render: (g) => <LanguageTag>{GUIDE_LANGUAGE[g.language] ?? g.language}</LanguageTag> },
  {
    key: "status",
    header: "결과",
    width: "12%",
    render: (g) => <Badge tone={GENERATION_STATUS[g.status].tone}>{GENERATION_STATUS[g.status].label}</Badge>,
  },
  {
    key: "duration",
    header: "소요",
    width: "9%",
    render: (g) => {
      const seconds = durationSeconds(g);
      return (
        <span className="text-[11.5px] whitespace-nowrap text-[#2B2118]/55">
          {seconds === null ? "–" : formatSeconds(seconds)}
        </span>
      );
    },
  },
  {
    key: "started",
    header: "시작",
    width: "20%",
    render: (g) => (
      <p className="text-[11.5px] leading-[18px] whitespace-nowrap text-[#2B2118]/65">{formatDateTime(g.createdAt)}</p>
    ),
  },
];
