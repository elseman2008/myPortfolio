import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../../utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "amber"
  | "indigo"
  | "success"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg" | "xl";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-amber text-[#151008] shadow-glow hover:scale-105 active:scale-95",
  secondary:
    "border border-base-border bg-base-raised/60 text-ink hover:border-signal-amber/50 hover:bg-base-raised/80",
  ghost:
    "text-ink-muted hover:bg-base-raised/60 hover:text-ink",
  amber:
    "bg-signal-amber text-[#151008] shadow-glow hover:scale-105 active:scale-95",
  indigo:
    "bg-signal-indigo text-white shadow-glowIndigo hover:scale-105 active:scale-95",
  success:
    "bg-emerald text-white shadow-glowEmerald hover:scale-105 active:scale-95",
  danger:
    "bg-ruby text-white hover:bg-ruby/80",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base",
  xl: "px-8 py-4 text-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-250",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-amber/50",
          variantClasses[variant],
          sizeClasses[size],
          "disabled:cursor-not-allowed disabled:opacity-60",
          className
        )}
        {...props}
      >
        {isLoading ? (
          <svg
            className="-ml-1 h-4 w-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.223A7.98 7.98 0 014 12H0c0 3.07 1.735 5.81 4.5 7.18l1.5-1.957z"
            />
          </svg>
        ) : leftIcon ? (
          <span className="flex items-center">{leftIcon}</span>
        ) : null}

        <span>{children}</span>

        {rightIcon && !isLoading && (
          <span className="flex items-center">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
