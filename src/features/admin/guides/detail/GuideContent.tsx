import type { AdminGuideContent } from "../../../../api/admin/types";
import Card from "../../components/Card";
import TextArea from "../../components/TextArea";
import { type ContentField, getSections, setText } from "./content";

type GuideContentProps = {
  content: AdminGuideContent;
  // 주면 편집 모드가 된다.
  onChange?: (content: AdminGuideContent) => void;
};

// 번호가 붙은 섹션들. 보기와 편집이 같은 모양을 쓴다.
export default function GuideContent({ content, onChange }: GuideContentProps) {
  return (
    <div className="flex flex-col gap-[16px]">
      {getSections(content).map((section, index) => (
        <Card
          key={section.title}
          title={section.title}
          leading={
            <span className="flex size-[24px] shrink-0 items-center justify-center rounded-[7px] bg-[#F1E6D2] text-[10.5px] font-semibold text-[#2B2118]/50">
              {String(index + 1).padStart(2, "0")}
            </span>
          }
          aside={`${section.items.length}개`}
        >
          {section.items.length === 0 ? (
            <p className="p-[20px] text-[12px] text-[#2B2118]/45">내용이 없어요.</p>
          ) : (
            <ol className="divide-y divide-[#2B2118]/10">
              {section.items.map((fields, i) => (
                <li key={i} className="flex flex-col gap-[10px] p-[20px]">
                  {fields.map((field) =>
                    onChange ? (
                      <TextArea
                        key={field.label}
                        label={field.label}
                        value={field.text}
                        onChange={(text) => onChange(setText(content, field.path, text))}
                        rows={2}
                        error={field.text.trim() ? undefined : "내용을 입력해주세요."}
                      />
                    ) : (
                      <FieldText key={field.label} field={field} />
                    ),
                  )}
                </li>
              ))}
            </ol>
          )}
        </Card>
      ))}
    </div>
  );
}

function FieldText({ field }: { field: ContentField }) {
  return (
    <div>
      <p className="text-[10.5px] leading-[16px] text-[#2B2118]/40">{field.label}</p>
      <p className="text-[12.5px] leading-[21px] break-words whitespace-pre-wrap text-[#2B2118]/70">{field.text}</p>
    </div>
  );
}
