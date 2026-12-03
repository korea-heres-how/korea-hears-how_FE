import { Link } from "react-router";
import type { AdminRole } from "../../../api/admin/types";
import AdminIcon from "../components/AdminIcon";
import type { IconName } from "../components/icons";

type QuickLinksProps = { role: AdminRole; pendingCount?: number }; // 아직 못 불러왔으면 없음

// 운영 바로가기. 초안 생성과 관광지 동기화는 SUPER_ADMIN에게만 보인다.
export default function QuickLinks({ role, pendingCount }: QuickLinksProps) {
  const isSuper = role === "SUPER_ADMIN";
  return (
    <section className="rounded-[16px] border border-[#2B2118]/10 bg-[#F7EEDF] p-[20px] lg:col-span-2 xl:col-span-1">
      <h2 className="flex items-center gap-[8px] text-[13px] font-semibold text-[#2B2118]">
        <span className="flex size-[32px] items-center justify-center rounded-[8px] bg-white text-[#E07A5F]">
          <AdminIcon name="compass" />
        </span>
        운영 바로가기
      </h2>
      <p className="pt-[12px] text-[11.5px] leading-[19px] text-[#2B2118]/55">
        {isSuper
          ? "검수와 생성 요청은 각 화면에서 바로 처리할 수 있습니다. 동기화는 실행 결과만 응답으로 확인합니다."
          : "검수할 가이드를 바로 열 수 있습니다."}
      </p>
      <div className="flex flex-col gap-[8px] pt-[14px]">
        <QuickLink icon="guide" label="검수 대기 가이드" to="/admin/guides?status=PENDING" trailing={pendingCount === undefined ? undefined : `${pendingCount}건`} />
        {isSuper && <QuickLink icon="sparkles" label="새 초안 생성" to="/admin/generations" />}
        {isSuper && <QuickLink icon="sync" label="관광지 동기화" to="/admin/places" />}
      </div>
    </section>
  );
}

function QuickLink({ icon, label, to, trailing }: { icon: IconName; label: string; to: string; trailing?: string }) {
  return (
    <Link
      to={to}
      className="flex h-[41px] items-center gap-[9px] rounded-[10px] bg-white px-[12px] text-[11.5px] font-medium text-[#2B2118]/70 hover:text-[#2B2118]"
    >
      <AdminIcon name={icon} size={14} className="text-[#E07A5F]" />
      <span className="flex-1">{label}</span>
      {trailing ? (
        <span className="text-[11px] text-[#2B2118]/40">{trailing}</span>
      ) : (
        <AdminIcon name="chevronRight" size={13} className="text-[#2B2118]/30" />
      )}
    </Link>
  );
}
