import { ApiError } from "../../../api/client";
import AdminButton from "./AdminButton";

type LoadStateProps = {
  error?: unknown; // 없으면 불러오는 중
  onRetry: () => void;
};

function errorText(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 403) return "이 정보를 볼 권한이 없어요.";
    if (error.status === 404) return "찾을 수 없는 정보예요.";
    if (error.code === "NETWORK_ERROR") return "서버에 연결하지 못했어요. 인터넷 연결을 확인해주세요.";
  }
  return "정보를 불러오지 못했어요. 잠시 후 다시 시도해주세요.";
}

// 불러오는 중 / 불러오기 실패 안내
export default function LoadState({ error, onRetry }: LoadStateProps) {
  if (error === undefined) {
    return (
      <p role="status" className="px-[20px] py-[64px] text-center text-[12px] text-[#2B2118]/45">
        불러오는 중…
      </p>
    );
  }
  return (
    <div role="alert" className="flex flex-col items-center gap-[14px] px-[20px] py-[56px]">
      <p className="text-center text-[12px] text-[#2B2118]/60">{errorText(error)}</p>
      <AdminButton icon="sync" label="다시 시도" onClick={onRetry} />
    </div>
  );
}
