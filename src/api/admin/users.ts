import { toUtcIso } from "../dates";
import { toServerUrl } from "../client";
import { adminRequest } from "./client";
import type { AdminUserCounts, AdminUserDetail, AdminUserListParams, AdminUserPage } from "./types";

const toIsoOrNull = (value: string | null) => (value ? toUtcIso(value) : null);

// GET /api/admin/users (SUPER_ADMIN 전용, 최근 가입 순)
// name·email은 부분 일치. 함께 보내면 둘 다 맞는 사람만 온다. 빈 글자는 보내면 안 된다(400).
export async function getAdminUsers({ page, pageSize, status, name, email }: AdminUserListParams): Promise<AdminUserPage> {
  const data = await adminRequest<AdminUserPage>("/api/admin/users", {
    query: {
      page,
      page_size: pageSize,
      status,
      name: name || undefined,
      email: email || undefined,
      sort: "createdAt,desc",
    },
  });
  return {
    totalElements: data.totalElements,
    items: data.items.map((user) => ({
      userId: user.userId,
      email: user.email,
      name: user.name,
      status: user.status,
      emailVerified: user.emailVerified,
      createdAt: toUtcIso(user.createdAt),
      deletedAt: toIsoOrNull(user.deletedAt),
    })),
  };
}

// GET /api/admin/users 를 상태별로 1건씩 불러 전체 개수(totalElements)만 쓴다. 집계 API는 따로 없다.
export async function getAdminUserCounts(): Promise<AdminUserCounts> {
  const [all, active, deleted] = await Promise.all([
    getAdminUsers({ page: 1, pageSize: 1 }),
    getAdminUsers({ page: 1, pageSize: 1, status: "ACTIVE" }),
    getAdminUsers({ page: 1, pageSize: 1, status: "DELETED" }),
  ]);
  return { ALL: all.totalElements, ACTIVE: active.totalElements, DELETED: deleted.totalElements };
}

// GET /api/admin/users/{userId} (SUPER_ADMIN 전용, 탈퇴 계정도 조회된다)
export async function getAdminUser(userId: number): Promise<AdminUserDetail> {
  const data = await adminRequest<AdminUserDetail>(`/api/admin/users/${userId}`);
  return {
    ...data,
    profileImageUrl: data.profileImageUrl ? toServerUrl(data.profileImageUrl) : null,
    createdAt: toUtcIso(data.createdAt),
    deletedAt: toIsoOrNull(data.deletedAt),
  };
}
