import {
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { useT } from "../../../contexts/language";

const MID_HEIGHT_PX = 290;
// 이 속도(px/ms)보다 빠르게 튕기면 가장 가까운 단계 대신 튕긴 방향의 다음 단계로 간다.
const FLICK_VELOCITY = 0.5;

type Snap = 0 | 1 | 2; // 0: 최소(손잡이 + 제목만), 1: 중간(피그마), 2: 최대(헤더 바로 아래까지)

type BottomSheetProps = {
  count?: number;
  // 조회 중이면 개수 대신 불러오는 중이라고 보여준다.
  loading?: boolean;
  // 시트 위쪽 오른편에 띄워서 시트와 같이 움직일 요소 (AI 버튼 등)
  floating?: ReactNode;
  // 시트 위쪽 가운데에 띄워서 시트와 같이 움직일 요소 ("이 위치에서 검색" 등)
  floatingCenter?: ReactNode;
  // 제목 줄 오른쪽에 둘 요소 ("전체 보기" 등)
  action?: ReactNode;
  // 최소·중간 단계에서 보여줄 내용 (가로 카드)
  children?: ReactNode;
  // 최대 단계(맨 위까지 끌어올림)에서 대신 보여줄 내용 (세로 목록). 없으면 children을 그대로 보여준다.
  expandedContent?: ReactNode;
  // 이 값이 바뀌면 내용 스크롤을 맨 위로 되돌린다. (선택한 장소가 목록 맨 앞으로 올 때)
  scrollResetKey?: unknown;
};

export default function BottomSheet({
  count,
  loading = false,
  floating,
  floatingCenter,
  action,
  children,
  expandedContent,
  scrollResetKey,
}: BottomSheetProps) {
  const t = useT();
  const sheetRef = useRef<HTMLDivElement>(null);
  const grabRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    startY: number;
    startHeight: number;
    lastY: number;
    lastTime: number;
    velocity: number;
  }>(null);

  const [size, setSize] = useState({ max: 0, min: 0, mid: 0 });
  const [snap, setSnap] = useState<Snap>(1);
  const [dragHeight, setDragHeight] = useState<number | null>(null);

  // 부모(지도 영역) 높이와 손잡이 + 제목 높이를 재서 각 단계 높이를 정한다. 화면 크기가 바뀌면 다시 잰다.
  useEffect(() => {
    const container = sheetRef.current?.parentElement;
    const grab = grabRef.current;
    if (!container || !grab) return;

    const measure = () => {
      const remScale = Math.min(
        parseFloat(getComputedStyle(document.documentElement).fontSize) / 16,
        1,
      );
      const max = container.clientHeight;
      const min = Math.min(grab.offsetHeight + 1, max);
      setSize({
        max,
        min,
        mid: Math.min(Math.max(MID_HEIGHT_PX * remScale, min), max),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(grab);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [scrollResetKey]);

  const heights = [size.min, size.mid, size.max];
  const height = dragHeight ?? heights[snap];

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      startY: e.clientY,
      startHeight: height,
      lastY: e.clientY,
      lastTime: e.timeStamp,
      velocity: 0,
    };
    setDragHeight(height);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dt = e.timeStamp - d.lastTime;
    if (dt > 0) d.velocity = (d.lastY - e.clientY) / dt;
    d.lastY = e.clientY;
    d.lastTime = e.timeStamp;
    setDragHeight(
      Math.min(
        Math.max(d.startHeight + d.startY - e.clientY, size.min),
        size.max,
      ),
    );
  };

  const onPointerUp = () => {
    const d = drag.current;
    if (!d || dragHeight === null) return;
    drag.current = null;

    let next: Snap;
    if (Math.abs(d.velocity) > FLICK_VELOCITY) {
      const above = heights.findIndex((h) => h > dragHeight);
      const below = heights.findLastIndex((h) => h < dragHeight);
      next = (
        d.velocity > 0 ? (above === -1 ? 2 : above) : below === -1 ? 0 : below
      ) as Snap;
    } else {
      next = heights.reduce(
        (best, h, i) =>
          Math.abs(h - dragHeight) < Math.abs(heights[best] - dragHeight)
            ? i
            : best,
        0,
      ) as Snap;
    }
    setSnap(next);
    setDragHeight(null);
  };

  return (
    <div
      ref={sheetRef}
      className={`absolute inset-x-0 bottom-0 z-20 flex h-full flex-col rounded-t-[min(0.875rem,14px)] border-t border-[rgba(43,33,24,0.06)] bg-[#FBF5EE] drop-shadow-[0_-8px_12px_rgba(43,33,24,0.06)] ${
        dragHeight === null ? "transition-transform duration-300 ease-out" : ""
      }`}
      // 시트 자체는 지도 영역 높이만큼 크게 두고, 보여줄 높이만큼만 위로 올린다.
      style={{ transform: `translateY(calc(100% - ${height}px))` }}
    >
      {floating && (
        <div className="absolute right-[min(1rem,16px)] bottom-[calc(100%+min(1rem,16px))]">
          {floating}
        </div>
      )}
      {floatingCenter && (
        <div className="absolute bottom-[calc(100%+min(0.75rem,12px))] left-1/2 -translate-x-1/2">
          {floatingCenter}
        </div>
      )}
      <div
        ref={grabRef}
        className="shrink-0 cursor-grab touch-none select-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="flex justify-center pt-[min(0.625rem,10px)] pb-[min(0.375rem,6px)]">
          <span className="h-[min(0.25rem,4px)] w-[min(2.5rem,40px)] rounded-full bg-[rgba(43,33,24,0.15)]" />
        </div>
        <div className="flex items-center justify-between gap-[min(0.5rem,8px)] px-[min(1rem,16px)] pb-[min(0.5rem,8px)]">
          <div>
            <h2 className="text-[min(1rem,16px)] font-semibold leading-[min(1.25rem,20px)] tracking-[-0.025em] text-[#2B2118]">
              {t("내 주변 장소", "Nearby places")}
            </h2>
            {/* 큰 제목은 고른 언어, 작은 부제는 다른 언어 */}
            <p className="mt-[min(0.125rem,2px)] text-[min(0.65625rem,10.5px)] leading-[min(0.8203rem,13.125px)] text-[rgba(43,33,24,0.45)]">
              {t("Nearby places", "내 주변 장소")}
              {loading && (
                <span role="status" className="font-medium text-[#E07A5F]">
                  {" · "}
                  {t("불러오는 중…", "Loading…")}
                </span>
              )}
              {!loading && count !== undefined && (
                <>
                  {" · "}
                  <span className="font-medium text-[#E07A5F]">{count}</span>
                  {t("곳", count === 1 ? " place" : " places")}
                </>
              )}
            </p>
          </div>
          {/* 손잡이 영역을 끄는 동작과 겹치지 않게, 버튼을 누를 때는 드래그를 시작하지 않는다. */}
          {action && (
            <div onPointerDown={(e) => e.stopPropagation()}>{action}</div>
          )}
        </div>
      </div>

      <div ref={contentRef} className="min-h-0 flex-1 overflow-y-auto">
        {snap === 2 && expandedContent !== undefined
          ? expandedContent
          : children}
      </div>
    </div>
  );
}
