import Card from "../../components/Card";
import TextArea from "../../components/TextArea";
import type { GuideContentValue } from "../../types";

type GuideContentProps = {
  content: GuideContentValue;
  // 주면 편집 모드가 된다.
  onChange?: (content: GuideContentValue) => void;
};

// 요약 + 번호가 붙은 섹션들. 보기와 편집이 같은 모양을 쓴다.
export default function GuideContent({ content, onChange }: GuideContentProps) {
  return (
    <div className="flex flex-col gap-[16px]">
      <ContentCard
        title="요약"
        text={content.summary}
        onChange={onChange && ((summary) => onChange({ ...content, summary }))}
      />
      {content.sections.map((section, index) => (
        <ContentCard
          key={section.id}
          number={index + 1}
          title={section.title}
          text={section.body}
          onChange={
            onChange &&
            ((body) =>
              onChange({
                ...content,
                sections: content.sections.map((s) => (s.id === section.id ? { ...s, body } : s)),
              }))
          }
        />
      ))}
    </div>
  );
}

type ContentCardProps = {
  number?: number;
  title: string;
  text: string;
  onChange?: (text: string) => void;
};

function ContentCard({ number, title, text, onChange }: ContentCardProps) {
  return (
    <Card
      title={title}
      leading={
        number !== undefined && (
          <span className="flex size-[24px] shrink-0 items-center justify-center rounded-[7px] bg-[#F1E6D2] text-[10.5px] font-semibold text-[#2B2118]/50">
            {String(number).padStart(2, "0")}
          </span>
        )
      }
      aside={`${text.length}자`}
    >
      <div className="p-[20px]">
        {onChange ? (
          <TextArea
            label={`${title} 내용`}
            hideLabel
            value={text}
            onChange={onChange}
            error={text.trim() ? undefined : "내용을 입력해주세요."}
          />
        ) : (
          <p className="text-[12.5px] leading-[23px] whitespace-pre-wrap text-[#2B2118]/70">{text}</p>
        )}
      </div>
    </Card>
  );
}
