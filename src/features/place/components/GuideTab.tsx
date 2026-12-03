import { type ReactNode, useState } from "react";
import { hasSentFeedback } from "../../../api/feedbackSent";
import { sendGuideFeedback } from "../../../api/place/feedback";
import type { GuideItem, PlaceGuide } from "../../../api/place/types";
import arrowDown from "../../../assets/guide/arrow-down.svg";
import Feedback from "../../../components/Feedback";
import { useT } from "../../../contexts/language";
import ComingSoon from "./ComingSoon";
import GuideNotice from "./GuideNotice";
import SectionTitle from "./SectionTitle";

const size = (px: number) => `min(${px / 16}rem, ${px}px)`;

// 관광지 상세 "행동 가이드" 탭: 헷갈릴 수 있는 점 / 이렇게 하면 돼요 / 주의하세요 + 평가
// 내용이 없는 섹션은 숨긴다.
export default function GuideTab({ guide }: { guide: PlaceGuide }) {
  const t = useT();
  const { guideId, confusions, steps, cautions, isReviewed, notice } = guide;
  if (confusions.length + steps.length + cautions.length === 0) return <ComingSoon />;

  return (
    <div>
      <GuideNotice isReviewed={isReviewed} notice={notice} />
      <div className="flex flex-col gap-[min(1.5rem,24px)]">
        {confusions.length > 0 && (
          <section>
            <SectionTitle
              title={t("여기서 헷갈릴 수 있어요", "You might find this confusing")}
              sub={t("You might find this confusing", "여기서 헷갈릴 수 있어요")}
            />
            <Box>
              {confusions.map(({ itemId, title, description }, i) => (
                <div key={itemId} className={`px-[min(0.875rem,14px)] py-[min(0.875rem,14px)] ${i > 0 ? DIVIDER : ""}`}>
                  <p className="text-[min(0.84375rem,13.5px)] leading-[min(1.16rem,18.563px)] font-medium text-[#2B2118]">
                    {title}
                  </p>
                  {description && <p className={`pt-[min(0.125rem,2px)] ${DESCRIPTION}`}>{description}</p>}
                </div>
              ))}
            </Box>
          </section>
        )}

        {steps.length > 0 && (
          <section>
            <SectionTitle
              title={t("이렇게 하면 돼요", "Here's what to do")}
              sub={t("Here's what to do", "이렇게 하면 돼요")}
            />
            <Box>
              <ol>
                {steps.map((step, i) => (
                  <Step key={step.itemId} step={step} number={i + 1} />
                ))}
              </ol>
            </Box>
          </section>
        )}

        {cautions.length > 0 && (
          <section>
            <SectionTitle title={t("주의하세요", "Good to know")} sub={t("Good to know", "주의하세요")} />
            <div className="mt-[min(0.625rem,10px)] flex flex-col gap-[min(0.625rem,10px)] rounded-[min(0.75rem,12px)] border border-[rgba(43,33,24,0.1)] bg-white p-[min(0.875rem,14px)]">
              {cautions.map(({ itemId, title, description }) => (
                <div key={itemId}>
                  <p className="text-[min(0.78125rem,12.5px)] leading-[min(1.0742rem,17.188px)] text-[rgba(43,33,24,0.7)]">
                    {title}
                  </p>
                  {description && <p className={`pt-[min(0.125rem,2px)] ${DESCRIPTION}`}>{description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* 평가는 승인된 가이드에만 할 수 있다. 가이드가 바뀌면 평가 상태도 새로 시작한다. */}
      {isReviewed && (
        <Feedback
          key={guideId}
          onSend={(result) => sendGuideFeedback(guideId, result)}
          alreadySent={hasSentFeedback("guide", guideId)}
        />
      )}
    </div>
  );
}

// 단계 하나. "자세히"를 누르면 설명을 펼친다. 설명이 없으면 버튼을 숨긴다.
function Step({ step, number }: { step: GuideItem; number: number }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <li className={`p-[min(0.75rem,12px)] ${number > 1 ? DIVIDER : ""}`}>
      <div className="flex items-center gap-[min(0.75rem,12px)]">
        <span className="flex size-[min(1.5rem,24px)] shrink-0 items-center justify-center rounded-full bg-[#E07A5F] text-[min(0.71875rem,11.5px)] leading-[min(1.078rem,17.25px)] font-medium text-[#F1E6D2]">
          {number}
        </span>
        <span className="min-w-0 flex-1 text-[min(0.84375rem,13.5px)] leading-[min(1.16rem,18.563px)] text-[#2B2118]">
          {step.title}
        </span>
        {step.description && (
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className="flex shrink-0 items-center gap-[min(0.125rem,2px)] text-[min(0.6875rem,11px)] leading-[min(1.03125rem,16.5px)] text-[rgba(224,122,95,0.7)]"
          >
            {open ? t("접기", "Less") : t("자세히", "More")}
            <img
              src={arrowDown}
              alt=""
              className={open ? "rotate-180" : ""}
              style={{ width: size(12), height: size(11) }}
            />
          </button>
        )}
      </div>
      {open && <p className={`pt-[min(0.375rem,6px)] pl-[min(2.25rem,36px)] ${DESCRIPTION}`}>{step.description}</p>}
    </li>
  );
}

const DESCRIPTION =
  "text-[min(0.78125rem,12.5px)] leading-[min(1.0742rem,17.188px)] text-[rgba(43,33,24,0.55)]";

const DIVIDER = "border-t border-[rgba(43,33,24,0.05)]";

function Box({ children }: { children: ReactNode }) {
  return (
    <div className="mt-[min(0.625rem,10px)] overflow-hidden rounded-[min(0.75rem,12px)] border border-[rgba(43,33,24,0.1)] bg-white">
      {children}
    </div>
  );
}
