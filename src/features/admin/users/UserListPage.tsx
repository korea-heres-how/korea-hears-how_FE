import { useState } from "react";
import type { AdminUserListParams, AdminUserStatus } from "../../../api/admin/types";
import { getAdminUserCounts, getAdminUsers } from "../../../api/admin/users";
import DataTable from "../components/DataTable";
import FilterTabs from "../components/FilterTabs";
import ListPanel from "../components/ListPanel";
import LoadState from "../components/LoadState";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import SearchInput from "../components/SearchInput";
import SelectBox from "../components/SelectBox";
import StatCard from "../components/StatCard";
import StatGrid from "../components/StatGrid";
import { useDebounced } from "../useDebounced";
import { useListParams } from "../useListParams";
import { useRemote } from "../useRemote";
import { userColumns } from "./userColumns";
import UserDetailDrawer from "./UserDetailDrawer";

const PAGE_SIZE = 7;
const MAX_PAGE = 1000; // 서버가 받는 가장 큰 page

const STATUS_TABS: { value: "ALL" | AdminUserStatus; label: string }[] = [
  { value: "ALL", label: "전체" },
  { value: "ACTIVE", label: "활성" },
  { value: "DELETED", label: "탈퇴" },
];

// 서버는 이름과 이메일을 따로 검색한다. 주소에는 이메일일 때만 by=EMAIL이 붙는다.
const SEARCH_OPTIONS: { value: "ALL" | "EMAIL"; label: string }[] = [
  { value: "ALL", label: "이름" },
  { value: "EMAIL", label: "이메일" },
];
const NAME_MAX = 20;
const EMAIL_MAX = 100;

// 목록을 불러온다. 주소의 page가 마지막 페이지를 넘으면 마지막 페이지를 불러온다.
async function loadUsers(params: AdminUserListParams) {
  const result = await getAdminUsers(params);
  const lastPage = Math.min(MAX_PAGE, Math.max(1, Math.ceil(result.totalElements / params.pageSize)));
  if (params.page <= lastPage) return { ...result, page: params.page };
  return { ...(await getAdminUsers({ ...params, page: lastPage })), page: lastPage };
}

const loadCounts = () => getAdminUserCounts();

// 사용자 목록 (SUPER_ADMIN 전용, 최근 가입 순)
export default function UserListPage() {
  const { getText, getOption, getPage, setFilter, setPage } = useListParams();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const status = getOption("status", STATUS_TABS);
  const searchBy = getOption("by", SEARCH_OPTIONS);
  const byEmail = searchBy === "EMAIL";
  const query = getText("q");
  const keyword = useDebounced(query.trim().slice(0, byEmail ? EMAIL_MAX : NAME_MAX).trim());

  const list = useRemote(loadUsers, {
    page: Math.min(getPage(), MAX_PAGE),
    pageSize: PAGE_SIZE,
    status: status === "ALL" ? undefined : status,
    ...(keyword ? (byEmail ? { email: keyword } : { name: keyword }) : {}),
  });
  const counts = useRemote(loadCounts, null).data;
  const countText = (key: keyof NonNullable<typeof counts>) => (counts ? `${counts[key]}명` : "–");

  return (
    <div className="flex flex-col gap-[16px]">
      <div className="pb-[8px]">
        <PageHeader
          title="사용자"
          description="가입자 현황을 확인합니다. 개인정보는 조회만 가능하며 수정 기능은 제공하지 않습니다."
        />
      </div>

      <StatGrid>
        <StatCard label="전체 사용자" value={countText("ALL")} hint="최근 가입 순" icon="users" tone="beige" />
        <StatCard label="활성 계정" value={countText("ACTIVE")} hint="탈퇴하지 않은 계정" icon="userCheck" tone="green" />
        <StatCard label="탈퇴 계정" value={countText("DELETED")} hint="조회는 가능하나 비활성" icon="userX" tone="red" />
      </StatGrid>

      <ListPanel
        filters={
          <FilterTabs
            label="계정 상태"
            tabs={STATUS_TABS.map((tab) => ({ ...tab, count: counts?.[tab.value] }))}
            value={status}
            onChange={(value) => setFilter("status", value)}
          />
        }
        controls={
          <>
            <SelectBox
              label="검색 기준"
              options={SEARCH_OPTIONS}
              value={searchBy}
              onChange={(value) => setFilter("by", value)}
            />
            <SearchInput
              value={query}
              onChange={(value) => setFilter("q", value)}
              placeholder={byEmail ? "이메일 검색" : "이름 검색"}
              maxLength={byEmail ? EMAIL_MAX : NAME_MAX}
            />
          </>
        }
        footer={
          <Pagination
            page={list.data?.page ?? 1}
            pageSize={PAGE_SIZE}
            total={list.data?.totalElements ?? 0}
            onChange={setPage}
          />
        }
      >
        {list.data ? (
          <div aria-busy={list.loading} className={list.loading ? "opacity-50" : ""}>
            <DataTable
              caption="사용자 목록"
              columns={userColumns((user) => setSelectedId(user.userId))}
              rows={list.data.items}
              getKey={(u) => u.userId}
              emptyText="조건에 맞는 사용자가 없어요."
              minWidth={760}
            />
          </div>
        ) : (
          <LoadState error={list.error} onRetry={list.reload} />
        )}
      </ListPanel>

      {selectedId !== null && <UserDetailDrawer userId={selectedId} onClose={() => setSelectedId(null)} />}
    </div>
  );
}
