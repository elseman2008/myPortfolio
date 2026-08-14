import { useEffect, useRef, useState } from "react";
import { cn } from "../../utils/cn";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

const toastIcons: Record<ToastType, JSX.Element> = {
  success: <CheckCircle size={18} className="text-emerald" />,
  error: <AlertCircle size={18} className="text-ruby" />,
  warning: <AlertCircle size={18} className="text-amber-400" />,
  info: <Info size={18} className="text-signal-indigo" />,
};

const toastBorderColors: Record<ToastType, string> = {
  success: "border-emerald/30",
  error: "border-ruby/30",
  warning: "border-amber-400/30",
  info: "border-signal-indigo/30",
};

interface ToastManagerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export function ToastManager({ toasts, onRemove }: ToastManagerProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}

function ToastItem({
  toast,
  onRemove,
}: {
  toast: Toast;
  onRemove: (id: string) => void;
}) {
  const [exiting, setExiting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleRemove = () => {
    setExiting(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      onRemove(toast.id);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border bg-base-surface/95 px-4 py-3 text-sm shadow-lg",
        "backdrop-blur-xl transition-all duration-300",
        toastBorderColors[toast.type],
        exiting
          ? "translate-x-full opacity-0"
          : "translate-x-0 opacity-100"
      )}
    >
      {toastIcons[toast.type]}
      <span className="text-ink">{toast.message}</span>
      <button
        type="button"
        onClick={handleRemove}
        className="rounded-md p-1 text-ink-muted hover:text-ink"
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  );
}
