import AdminIcon from "../components/AdminIcon";
import Badge from "../components/Badge";
import type { DataColumn } from "../components/DataTable";
import InitialAvatar from "../components/InitialAvatar";
import { formatDate, formatRelative } from "../format";
import { USER_STATUS } from "../labels";
import type { UserSummary } from "../types";

// 사용자 표의 열. onOpen: 상세 버튼을 눌렀을 때
export function userColumns(onOpen: (user: UserSummary) => void): DataColumn<UserSummary>[] {
  return [
    {
      key: "user",
      header: "사용자",
      width: "36%",
      render: (u) => (
        <div className="flex items-center gap-[10px]">
          <InitialAvatar name={u.name} />
          <div className="min-w-0">
            <p className="truncate text-[12.5px] leading-[19px] font-medium text-[#2B2118]/85">{u.name}</p>
            <p className="truncate text-[10.5px] leading-[17px] text-[#2B2118]/40">{u.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "locale",
      header: "언어 · 국가",
      width: "15%",
      render: (u) => (
        <>
          <p className="truncate text-[11.5px] leading-[18px] text-[#2B2118]/60">{u.language}</p>
          <p className="truncate text-[10.5px] leading-[16px] text-[#2B2118]/35">{u.country}</p>
        </>
      ),
    },
    {
      key: "joined",
      header: "가입일",
      width: "14%",
      render: (u) => <span className="text-[11.5px] whitespace-nowrap text-[#2B2118]/55">{formatDate(u.joinedAt)}</span>,
    },
    {
      key: "active",
      header: "최근 활동",
      width: "12%",
      render: (u) => (
        <span className="text-[11.5px] whitespace-nowrap text-[#2B2118]/55">{formatRelative(u.lastActiveAt)}</span>
      ),
    },
    {
      key: "status",
      header: "상태",
      width: "12%",
      render: (u) => <Badge tone={USER_STATUS[u.status].tone}>{USER_STATUS[u.status].label}</Badge>,
    },
    {
      key: "detail",
      header: "상세",
      width: "11%",
      align: "right",
      render: (u) => (
        <button
          type="button"
          aria-label={`${u.name} 상세 보기`}
          onClick={() => onOpen(u)}
          className="inline-flex size-[28px] items-center justify-center rounded-[8px] border border-[#2B2118]/10 bg-white text-[#2B2118]/45 hover:bg-[#2B2118]/5"
        >
          <AdminIcon name="chevronRight" size={14} />
        </button>
      ),
    },
  ];
}
