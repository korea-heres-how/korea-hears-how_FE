import type { AdminGuideContent } from "../../../../api/admin/types";

// 본문 안에서 글 하나의 위치. 예: ["highlights", "highlights", 0, "text", "ko"]
export type ContentPath = (string | number)[];
export type ContentField = { path: ContentPath; label: string; text: string };
export type ContentSection = { title: string; items: ContentField[][] };

const TEXT = [
  { key: ["text", "ko"], label: "한국어" },
  { key: ["text", "en"], label: "English" },
];
const TITLE_AND_DESCRIPTION = [
  { key: ["title", "ko"], label: "제목 (한국어)" },
  { key: ["title", "en"], label: "제목 (English)" },
  { key: ["description", "ko"], label: "설명 (한국어)" },
  { key: ["description", "en"], label: "설명 (English)" },
];
const PHRASE = [
  { key: ["korean"], label: "한국어" },
  { key: ["romanization"], label: "로마자 발음" },
  { key: ["english"], label: "English" },
];

// 화면에 보여주고 편집하는 부분. 나머지(출처·근거 등)는 건드리지 않고 그대로 돌려보낸다.
const SECTIONS = [
  { title: "이것만 기억하세요", path: ["highlights", "highlights"], fields: TEXT },
  { title: "여기서 헷갈릴 수 있어요", path: ["actionGuide", "action_guide", "confusing_points"], fields: TITLE_AND_DESCRIPTION },
  { title: "이렇게 하면 돼요", path: ["actionGuide", "action_guide", "steps"], fields: TITLE_AND_DESCRIPTION },
  { title: "주의하세요", path: ["actionGuide", "action_guide", "cautions"], fields: TEXT },
  { title: "현장 한국어 · 들을 수 있는 말", path: ["koreanPhrases", "korean_phrases", "heard"], fields: PHRASE },
  { title: "현장 한국어 · 내가 할 말", path: ["koreanPhrases", "korean_phrases", "to_say"], fields: PHRASE },
];

function getAt(value: unknown, path: ContentPath): unknown {
  return path.reduce<unknown>((v, key) => (v as Record<string | number, unknown> | null | undefined)?.[key], value);
}

// 서버가 만들지 못해 비어 있는(null) 부분은 빈 섹션이 된다.
export function getSections(content: AdminGuideContent): ContentSection[] {
  return SECTIONS.map(({ title, path, fields }) => {
    const list = getAt(content, path);
    return {
      title,
      items: (Array.isArray(list) ? list : []).map((_, index) =>
        fields.flatMap(({ key, label }) => {
          const fieldPath = [...path, index, ...key];
          const text = getAt(content, fieldPath);
          return typeof text === "string" ? [{ path: fieldPath, label, text }] : [];
        }),
      ),
    };
  });
}

// path 위치의 글만 바꾼 새 본문
export function setText(content: AdminGuideContent, path: ContentPath, text: string): AdminGuideContent {
  return setAt(content, path, text) as AdminGuideContent;
}

function setAt(value: unknown, [key, ...rest]: ContentPath, text: string): unknown {
  if (key === undefined) return text;
  const copy = (Array.isArray(value) ? [...value] : { ...(value as object) }) as Record<string | number, unknown>;
  copy[key] = setAt(copy[key], rest, text);
  return copy;
}

// 비어 있는 글이 없는지
export function isContentValid(content: AdminGuideContent) {
  return getSections(content).every((s) => s.items.every((fields) => fields.every((f) => f.text.trim())));
}
