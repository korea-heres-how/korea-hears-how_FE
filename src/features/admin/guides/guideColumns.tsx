import type { AdminGuideSummary } from "../../../api/admin/types";
import Badge from "../components/Badge";
import type { DataColumn } from "../components/DataTable";
import IconBox from "../components/IconBox";
import LanguageTag from "../components/LanguageTag";
import RowLink from "../components/RowLink";
import { formatDateTime } from "../format";
import { GUIDE_LANGUAGE, GUIDE_STATUS } from "../labels";

// 가이드 검수 목록 표의 열
export const GUIDE_COLUMNS: DataColumn<AdminGuideSummary>[] = [
  {
    key: "place",
    header: "장소",
    width: "34%",
    render: (g) => (
      <div className="flex items-center gap-[10px]">
        <IconBox icon="pin" tone="beige" size={32} />
        <div className="min-w-0">
          <p className="truncate text-[12.5px] leading-[19px] font-semibold text-[#2B2118]">{g.placeName || g.placeId}</p>
          <p className="truncate text-[10.5px] leading-[17px] text-[#2B2118]/40">
            {g.region && `${g.region} · `}
            <span className="font-mono">{g.placeId}</span>
          </p>
        </div>
      </div>
    ),
  },
  { key: "language", header: "언어", width: "11%", render: (g) => <LanguageTag>{GUIDE_LANGUAGE[g.language] ?? g.language}</LanguageTag> },
  {
    key: "status",
    header: "상태",
    width: "14%",
    render: (g) => <Badge tone={GUIDE_STATUS[g.reviewStatus].tone}>{GUIDE_STATUS[g.reviewStatus].label}</Badge>,
  },
  {
    key: "version",
    header: "버전",
    width: "7%",
    render: (g) => <span className="text-[11.5px] text-[#2B2118]/55">v{g.version}</span>,
  },
  {
    key: "updated",
    header: "최근 수정",
    width: "18%",
    render: (g) => (
      <p className="text-[11.5px] leading-[18px] whitespace-nowrap text-[#2B2118]/65">{formatDateTime(g.updatedAt)}</p>
    ),
  },
  {
    key: "review",
    header: "검토",
    width: "16%",
    align: "right",
    render: (g) => {
      const label = g.reviewStatus === "PENDING" ? "검토하기" : "열기";
      return <RowLink to={`/admin/guides/${g.guideId}`} label={label} ariaLabel={`${g.placeName || g.placeId} ${GUIDE_LANGUAGE[g.language] ?? g.language} ${label}`} />;
    },
  },
];
