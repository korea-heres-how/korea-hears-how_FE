import Badge from "./Badge";

// HTTP 상태 코드. 500번대(서버 오류)는 빨강, 그 밖은 베이지
export default function HttpStatusBadge({ status }: { status: number }) {
  return (
    <Badge tone={status >= 500 ? "red" : "beige"} icon={status >= 500 ? "alarm" : "info"}>
      {status}
    </Badge>
  );
}
