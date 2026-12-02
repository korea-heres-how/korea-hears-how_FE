import type { ReactNode } from "react";

type CardListProps<T> = {
  items: T[];
  getKey: (item: T) => string | number;
  emptyText: string;
  renderItem: (item: T) => ReactNode;
};

// 카드 안에서 줄로 나뉘는 목록. 비어 있으면 안내 문구를 보여준다.
export default function CardList<T>({ items, getKey, emptyText, renderItem }: CardListProps<T>) {
  if (items.length === 0) {
    return <p className="px-[20px] py-[32px] text-center text-[12px] text-[#2B2118]/45">{emptyText}</p>;
  }
  return (
    <ul className="divide-y divide-[#2B2118]/5">
      {items.map((item) => (
        <li key={getKey(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
