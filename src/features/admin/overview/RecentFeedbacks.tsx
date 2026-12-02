import Card from "../components/Card";
import CardList from "../components/CardList";
import IconBox from "../components/IconBox";
import { formatRelative } from "../format";
import { FEEDBACK_TYPE } from "../labels";
import type { FeedbackSummary } from "../types";

export default function RecentFeedbacks({ feedbacks }: { feedbacks: FeedbackSummary[] }) {
  return (
    <Card title="최근 피드백" description="피드백 응답 기준" link={{ label: "전체", to: "/admin/feedbacks" }}>
      <CardList
        items={feedbacks}
        getKey={(f) => f.id}
        emptyText="남겨진 피드백이 없어요."
        renderItem={(f) => {
          const { label, icon } = FEEDBACK_TYPE[f.type];
          return (
            <div className="flex items-start gap-[10px] px-[20px] py-[12px]">
              <IconBox icon={icon} tone={f.helpful ? "green" : "red"} size={28} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-[6px] text-[11px] leading-[17px]">
                  <span className="font-medium text-[#2B2118]/60">{label}</span>
                  <span className={`text-[10px] font-medium ${f.helpful ? "text-[#4E9179]" : "text-[#B4453A]"}`}>
                    {f.helpful ? "도움됐어요" : "개선 필요"}
                  </span>
                  <span className="ml-auto text-[10px] text-[#2B2118]/30">{formatRelative(f.createdAt)}</span>
                </p>
                <p className="truncate text-[11px] leading-[19px] text-[#2B2118]/50">
                  {f.comment ?? "의견 없이 반응만 기록됨"}
                </p>
              </div>
            </div>
          );
        }}
      />
    </Card>
  );
}
