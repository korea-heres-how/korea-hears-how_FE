import { useState } from "react";
import { mockUsers } from "../../../api/mocks/admin";
import DataTable from "../components/DataTable";
import FilterTabs from "../components/FilterTabs";
import ListPanel from "../components/ListPanel";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import SearchInput from "../components/SearchInput";
import StatCard from "../components/StatCard";
import StatGrid from "../components/StatGrid";
import { isWithinDays } from "../format";
import type { UserStatus, UserSummary } from "../types";
import { useListParams } from "../useListParams";
import { userColumns } from "./userColumns";
import UserDetailDrawer from "./UserDetailDrawer";

const PAGE_SIZE = 7;

const STATUS_TABS: { value: "ALL" | UserStatus; label: string }[] = [
  { value: "ALL", label: "전체" },
  { value: "ACTIVE", label: "활성" },
  { value: "DELETED", label: "탈퇴" },
];

// 사용자 목록 (SUPER_ADMIN 전용, 최근 가입 순). 지금은 예시 데이터
export default function UserListPage() {
  const { getText, getOption, setFilter, setPage, paginate } = useListParams();
  const [selected, setSelected] = useState<UserSummary | null>(null);

  const status = getOption("status", STATUS_TABS);
  const query = getText("q");
  const keyword = query.trim().toLowerCase();
  const filtered = mockUsers.filter(
    (u) =>
      (status === "ALL" || u.status === status) &&
      [u.name, u.email, u.country].some((text) => text.toLowerCase().includes(keyword)),
  );
  const { page, rows } = paginate(filtered, PAGE_SIZE);

  const activeCount = mockUsers.filter((u) => u.status === "ACTIVE").length;
  const deletedCount = mockUsers.length - activeCount;
  const recentCount = mockUsers.filter((u) => isWithinDays(u.lastActiveAt, 7)).length;
  const counts = { ALL: mockUsers.length, ACTIVE: activeCount, DELETED: deletedCount };

  return (
    <div className="flex flex-col gap-[16px]">
      <div className="pb-[8px]">
        <PageHeader
          title="사용자"
          description="가입자 현황과 활동량을 확인합니다. 개인정보는 조회만 가능하며 수정 기능은 제공하지 않습니다."
        />
      </div>

      <StatGrid>
        <StatCard label="전체 사용자" value={`${mockUsers.length}명`} hint="최근 가입 순" icon="users" tone="beige" />
        <StatCard label="활성 계정" value={`${activeCount}명`} hint="탈퇴하지 않은 계정" icon="userCheck" tone="green" />
        <StatCard label="탈퇴 계정" value={`${deletedCount}명`} hint="조회는 가능하나 비활성" icon="userX" tone="red" />
        <StatCard label="최근 7일 활동" value={`${recentCount}명`} hint="불러온 목록 기준" icon="pulse" tone="orange" />
      </StatGrid>

      <div>
        <ListPanel
          filters={
            <FilterTabs
              label="계정 상태"
              tabs={STATUS_TABS.map((tab) => ({ ...tab, count: counts[tab.value] }))}
              value={status}
              onChange={(value) => setFilter("status", value)}
            />
          }
          controls={
            <SearchInput
              value={query}
              onChange={(value) => setFilter("q", value)}
              placeholder="이름, 이메일, 국가 검색"
            />
          }
          footer={<Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={setPage} />}
        >
          <DataTable
            caption="사용자 목록"
            columns={userColumns(setSelected)}
            rows={rows}
            getKey={(u) => u.id}
            emptyText="조건에 맞는 사용자가 없어요."
            minWidth={760}
          />
        </ListPanel>
        <p className="pt-[16px] text-[10.5px] leading-[16px] text-[#2B2118]/35">집계는 현재 불러온 목록 기준입니다.</p>
      </div>

      {selected && <UserDetailDrawer user={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
