import { type HTMLAttributes, type ReactNode, forwardRef } from "react";
import { cn } from "../../utils/cn";
import { X } from "lucide-react";

export interface ModalProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  isOpen: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  showCloseButton?: boolean;
}

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      isOpen,
      onClose,
      title,
      description,
      size = "md",
      showCloseButton = true,
      className,
      children,
      ...props
    },
    ref
  ) => {
    if (!isOpen) return null;

    const sizeClasses = {
      sm: "max-w-sm",
      md: "max-w-lg",
      lg: "max-w-2xl",
      xl: "max-w-4xl",
      full: "max-w-full h-full",
    };

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
        {...props}
        ref={ref}
      >
        <div
          className="absolute inset-0 bg-base/80 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />

        <div
          className={cn(
            "relative w-full rounded-2xl border border-base-border bg-base-surface/90",
            "backdrop-blur-xl shadow-2xl",
            "animate-in fade-in-0 zoom-in-95 duration-200",
            sizeClasses[size],
            className
          )}
          onClick={(e) => e.stopPropagation()}
          {...props}
        >
          {title && (
            <div className="border-b border-base-border px-6 py-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {title}
                </h3>
                {showCloseButton && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md p-1.5 text-ink-muted hover:bg-base-raised hover:text-ink"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
              {description && (
                <p className="mt-1 text-sm text-ink-muted">{description}</p>
              )}
            </div>
          )}

          <div className="p-6">{children}</div>
        </div>
      </div>
    );
  }
);

Modal.displayName = "Modal";

export const ModalHeader = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "border-b border-base-border px-6 py-4",
      className
    )}
    {...props}
  />
));
ModalHeader.displayName = "ModalHeader";

export const ModalContent = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("px-6 py-4", className)} {...props} />
));
ModalContent.displayName = "ModalContent";

export const ModalFooter = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center justify-end gap-3 border-t border-base-border px-6 py-4",
      className
    )}
    {...props}
  />
));
ModalFooter.displayName = "ModalFooter";

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      description={description}
      size="sm"
      showCloseButton={false}
    >
      <ModalFooter>
        <button
          type="button"
          onClick={onClose}
          className="btn-secondary"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className={cn(
            destructive ? "btn-primary bg-ruby hover:bg-ruby/80" : "btn-primary"
          )}
        >
          {confirmLabel}
        </button>
      </ModalFooter>
    </Modal>
  );
}
