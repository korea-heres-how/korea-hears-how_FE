import type { AdminUserDetail } from "../../../api/admin/types";
import { getAdminUser } from "../../../api/admin/users";
import Badge from "../components/Badge";
import DescriptionList from "../components/DescriptionList";
import InitialAvatar from "../components/InitialAvatar";
import LoadState from "../components/LoadState";
import SideDrawer from "../components/SideDrawer";
import { formatDateTime } from "../format";
import { APP_LANGUAGE, LOGIN_TYPE, USER_STATUS } from "../labels";
import { useRemote } from "../useRemote";

// 사용자 상세 창. 조회만 할 수 있다. (서버에도 수정 API가 없다)
export default function UserDetailDrawer({ userId, onClose }: { userId: number; onClose: () => void }) {
  const { data, error, loading, reload } = useRemote(getAdminUser, userId);
  return (
    <SideDrawer title="사용자 상세" onClose={onClose}>
      {loading || !data ? <LoadState error={error} onRetry={reload} /> : <UserDetail user={data} />}
    </SideDrawer>
  );
}

function UserDetail({ user }: { user: AdminUserDetail }) {
  const status = USER_STATUS[user.status];
  return (
    <>
      <div className="flex items-center gap-[12px] pb-[16px]">
        <InitialAvatar name={user.displayName || user.name} imageUrl={user.profileImageUrl} size={44} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] leading-[22px] font-semibold">{user.displayName || user.name}</p>
          <p className="text-[11.5px] leading-[18px] break-words text-[#2B2118]/45">{user.email}</p>
        </div>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>
      <DescriptionList
        items={[
          { label: "사용자 번호", value: user.userId },
          { label: "이름", value: user.name },
          { label: "표시 이름", value: user.displayName },
          { label: "앱 언어", value: APP_LANGUAGE[user.appLanguage] ?? user.appLanguage },
          { label: "로그인 방식", value: LOGIN_TYPE[user.loginType] ?? user.loginType },
          { label: "이메일 인증", value: user.emailVerified ? "완료" : "미완료" },
          { label: "즐겨찾기", value: `${user.favoriteCount}곳` },
          { label: "가입일", value: formatDateTime(user.createdAt) },
          ...(user.deletedAt ? [{ label: "탈퇴일", value: formatDateTime(user.deletedAt) }] : []),
        ]}
      />
      <p className="pt-[12px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
        개인정보는 조회만 가능하며 수정 기능은 제공하지 않습니다.
      </p>
    </>
  );
}
