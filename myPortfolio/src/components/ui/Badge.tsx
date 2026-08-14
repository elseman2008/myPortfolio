import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "../../utils/cn";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "default"
    | "amber"
    | "indigo"
    | "success"
    | "warning"
    | "danger"
    | "outline";
  size?: "sm" | "md";
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "border-base-border bg-base-raised/80 text-ink-muted",
  amber: "border-signal-amber/30 bg-signal-amber/10 text-signal-amber",
  indigo: "border-signal-indigo/30 bg-signal-indigo/10 text-signal-indigo",
  success: "border-emerald/30 bg-emerald/10 text-emerald",
  warning: "border-amber-400/30 bg-amber-400/10 text-amber-400",
  danger: "border-ruby/30 bg-ruby/10 text-ruby",
  outline: "border-base-border bg-transparent text-ink-muted",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", size = "md", children, ...props }, ref) => {
    const sizeClasses = {
      sm: "px-2 py-0.5 text-[10px]",
      md: "px-3 py-1 text-xs",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full border font-mono font-medium",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
