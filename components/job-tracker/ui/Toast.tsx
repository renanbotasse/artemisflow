import type { ToastState } from "@/components/job-tracker/model";

type ToastProps = {
  toast: ToastState;
};

export function Toast({ toast }: ToastProps): JSX.Element | null {
  if (!toast) return null;

  const typeClass =
    toast.type === "success"
      ? "border-[#bce1c4] bg-[#f3fff6] text-[#255e3f]"
      : toast.type === "error"
        ? "border-[#e8bbbb] bg-[#fff5f5] text-[#8b3232]"
        : "border-[rgba(42,59,90,0.8)] bg-white text-[#1d2a43]";

  return (
    <div className={`fixed bottom-3.5 right-3.5 z-[130] max-w-[min(460px,calc(100vw-24px))] rounded-[10px] border px-3.5 py-2.5 shadow-[0_14px_36px_rgba(3,9,26,0.45)] ${typeClass}`}>
      {toast.message}
    </div>
  );
}
