import Badge from "../components/Badge";
import DescriptionList from "../components/DescriptionList";
import InitialAvatar from "../components/InitialAvatar";
import SideDrawer from "../components/SideDrawer";
import { formatDate, formatRelative } from "../format";
import { LOGIN_TYPE, USER_STATUS } from "../labels";
import type { UserSummary } from "../types";

// 사용자 상세 창. 조회만 할 수 있다. (서버에도 수정 API가 없다)
export default function UserDetailDrawer({ user, onClose }: { user: UserSummary; onClose: () => void }) {
  return (
    <SideDrawer title="사용자 상세" onClose={onClose}>
      <div className="flex items-center gap-[12px] pb-[16px]">
        <InitialAvatar name={user.name} size={44} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] leading-[22px] font-semibold">{user.name}</p>
          <p className="text-[11.5px] leading-[18px] break-words text-[#2B2118]/45">{user.email}</p>
        </div>
        <Badge tone={USER_STATUS[user.status].tone}>{USER_STATUS[user.status].label}</Badge>
      </div>
      <DescriptionList
        items={[
          { label: "사용자 번호", value: user.id },
          { label: "언어", value: user.language },
          { label: "국가", value: user.country },
          { label: "로그인 방식", value: LOGIN_TYPE[user.loginType] },
          { label: "이메일 인증", value: user.emailVerified ? "완료" : "미완료" },
          { label: "즐겨찾기", value: `${user.favoriteCount}곳` },
          { label: "가입일", value: formatDate(user.joinedAt) },
          { label: "최근 활동", value: formatRelative(user.lastActiveAt) },
          ...(user.deletedAt ? [{ label: "탈퇴일", value: formatDate(user.deletedAt) }] : []),
        ]}
      />
      <p className="pt-[12px] text-[10.5px] leading-[16px] text-[#2B2118]/35">
        개인정보는 조회만 가능하며 수정 기능은 제공하지 않습니다.
      </p>
    </SideDrawer>
  );
}
