// "방금 전", "8시간 전", "3일 전"
export function formatRelative(iso: string, now = Date.now()) {
  const minutes = Math.floor((now - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return "방금 전";
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  return `${Math.floor(hours / 24)}일 전`;
}

// "2026.12.02"
export function formatDate(iso: string) {
  return formatDateTime(iso).slice(0, 10);
}

// 지금부터 days일 안인지
export function isWithinDays(iso: string, days: number, now = Date.now()) {
  return now - new Date(iso).getTime() <= days * 86_400_000;
}

// "2026.12.02 09:12"
export function formatDateTime(iso: string) {
  const d = new Date(iso);
  const two = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${two(d.getMonth() + 1)}.${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;
}

// 18.43 → "18.4초"
export function formatSeconds(seconds: number) {
  return `${seconds.toFixed(1)}초`;
}

// "12.02 (수)"
export function formatToday(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${month}.${day} (${"일월화수목금토"[date.getDay()]})`;
}
