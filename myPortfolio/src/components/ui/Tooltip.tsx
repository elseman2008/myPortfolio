import { type ReactNode, forwardRef } from "react";
import { cn } from "../../utils/cn";

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  delay?: number;
  className?: string;
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  ({ content, children, position = "top", className }, ref) => {
    const positionClasses = {
      top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
      bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
      left: "right-full top-1/2 -translate-y-1/2 mr-2",
      right: "left-full top-1/2 -translate-y-1/2 ml-2",
    };

    return (
      <span
        ref={ref}
      className={cn(
        "relative inline-block cursor-pointer group",
        className
      )}
        data-tooltip
      >
        {children}
        <span
          className={cn(
            "pointer-events-none absolute opacity-0 transition-opacity duration-200",
            "whitespace-nowrap rounded-md bg-base-raised px-2.5 py-1 font-mono text-xs text-ink-muted",
            "before:absolute before:inset-0 before:rounded-md before:bg-base-raised",
            positionClasses[position],
            "group-hover:opacity-100"
          )}
          style={{ zIndex: 999 }}
        >
          {content}
        </span>
      </span>
    );
  }
);

Tooltip.displayName = "Tooltip";
