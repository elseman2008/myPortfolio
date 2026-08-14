import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "../../utils/cn";

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "gradient" | "striped";
  animated?: boolean;
  showValue?: boolean;
  label?: string;
  color?: "amber" | "indigo" | "emerald";
}

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      className,
      value,
      max = 100,
      size = "md",
      variant = "default",
      animated = false,
      showValue = false,
      label,
      color = "amber",
    },
    ref
  ) => {
    const percent = Math.min(100, Math.max(0, (value / max) * 100));

    const sizeClasses = {
      sm: "h-2",
      md: "h-3",
      lg: "h-4",
    };

    const colorClasses = {
      amber: "bg-gradient-amber",
      indigo: "bg-gradient-indigo",
      emerald: "bg-emerald",
    };

    return (
      <div ref={ref} className={cn("w-full", className)}>
        {(label || showValue) && (
          <div className="mb-2 flex items-center justify-between">
            {label && <span className="font-mono text-xs text-ink-muted">{label}</span>}
            {showValue && (
              <span className="font-mono text-xs text-ink-muted">{value}/{max}</span>
            )}
          </div>
        )}
        <div
          className={cn(
            "w-full overflow-hidden rounded-full bg-base-raised/80",
            sizeClasses[size]
          )}
        >
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              colorClasses[color],
              animated && "animate-pulse",
            )}
            style={{
              width: `${percent}%`,
              ...(variant === "striped" && {
                backgroundImage:
                  "repeating-linear-gradient(45deg, rgba(255,255,255,0.15), rgba(255,255,255,0.15) 2px, transparent 2px, transparent 4px)",
                backgroundSize: "8px 8px",
              }),
            }}
          />
        </div>
      </div>
    );
  }
);

ProgressBar.displayName = "ProgressBar";
