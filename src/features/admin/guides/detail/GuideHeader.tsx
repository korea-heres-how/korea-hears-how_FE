import type { ReactNode } from "react";
import type { AdminGuideDetail } from "../../../../api/admin/types";
import AdminIcon from "../../components/AdminIcon";
import Badge from "../../components/Badge";
import LanguageTag from "../../components/LanguageTag";
import { formatDateTime } from "../../format";
import { GUIDE_LANGUAGE, GUIDE_STATUS } from "../../labels";

// 상세 맨 위 카드: 상태·언어·버전 + 장소 이름 + 오른쪽 버튼
export default function GuideHeader({ guide, actions }: { guide: AdminGuideDetail; actions: ReactNode }) {
  return (
    <section className="flex flex-col gap-[16px] rounded-[16px] border border-[#2B2118]/10 bg-white p-[20px] md:flex-row md:items-start md:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-[8px]">
          <Badge tone={GUIDE_STATUS[guide.reviewStatus].tone}>{GUIDE_STATUS[guide.reviewStatus].label}</Badge>
          <LanguageTag>{GUIDE_LANGUAGE[guide.language] ?? guide.language}</LanguageTag>
          <span className="text-[10.5px] text-[#2B2118]/45">v{guide.version}</span>
        </div>
        <h1 className="font-admin-serif pt-[8px] text-[28px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#2B2118]">
          {guide.placeName || guide.placeId}
          <span className="pl-[8px] text-[16px] tracking-normal text-[#2B2118]/35">Guide #{guide.guideId}</span>
        </h1>
        <p className="flex flex-wrap items-center gap-x-[16px] gap-y-[2px] pt-[4px] text-[11.5px] leading-[18px] text-[#2B2118]/45">
          {guide.region && (
            <span className="flex items-center gap-[4px]">
              <AdminIcon name="pin" size={13} />
              {guide.region}
            </span>
          )}
          <span className="font-mono text-[11px]">{guide.placeId}</span>
          <span>수정 {formatDateTime(guide.updatedAt)}</span>
        </p>
      </div>
      <div className="flex shrink-0 gap-[8px]">{actions}</div>
    </section>
  );
}
