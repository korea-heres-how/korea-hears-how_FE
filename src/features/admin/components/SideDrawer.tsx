import { type ReactNode, useLayoutEffect, useRef } from "react";
import AdminIcon from "./AdminIcon";

type SideDrawerProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

// 오른쪽에서 열리는 상세 창. 바깥을 누르거나 Esc를 누르면 닫힌다.
// dialog.showModal()이 뒤 화면 조작 막기와 초점 가두기를 맡는다.
export default function SideDrawer({ title, onClose, children }: SideDrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // 화면에서 사라지기 전에 close()해야 초점이 열었던 버튼으로 돌아간다. → useLayoutEffect
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // 안쪽 내용이 창을 가득 채우므로, dialog 자신이 눌렸으면 바깥(배경)을 누른 것이다.
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[400px] bg-white p-0 text-[#2B2118] backdrop:bg-[#2B2118]/40"
    >
      <div className="flex h-full flex-col">
        <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#2B2118]/10 px-[20px]">
          <h2 className="text-[15px] font-semibold">{title}</h2>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="flex size-[36px] items-center justify-center rounded-[10px] border border-[#2B2118]/10 text-[#2B2118]/60 hover:bg-[#2B2118]/5"
          >
            <AdminIcon name="close" size={16} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-[20px]">{children}</div>
      </div>
    </dialog>
  );
}
