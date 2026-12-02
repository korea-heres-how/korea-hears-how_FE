import type { ReactNode } from "react";

// StatCard를 가로로 늘어놓는 틀. 카드 수에 맞춰 칸이 나뉜다.
export default function StatGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:auto-cols-fr xl:grid-flow-col xl:grid-cols-none">
      {children}
    </div>
  );
}
