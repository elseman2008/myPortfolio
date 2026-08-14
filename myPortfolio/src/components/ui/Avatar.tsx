import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "../../utils/cn";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  status?: "online" | "offline" | "away" | "busy";
}

const initials = (name?: string) => {
  if (!name) return "";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, src, alt, name, size = "md", status }, ref) => {
    const sizeClasses = {
      xs: "h-6 w-6 text-xs",
      sm: "h-8 w-8 text-sm",
      md: "h-10 w-10 text-base",
      lg: "h-12 w-12 text-lg",
      xl: "h-16 w-16 text-2xl",
    };

    const statusColors = {
      online: "bg-emerald",
      offline: "bg-ink-faint",
      away: "bg-amber-400",
      busy: "bg-ruby",
    };

    return (
      <span className="relative inline-block" ref={ref}>
        {src ? (
          <img
            src={src}
            alt={alt ?? name ?? ""}
            className={cn(
              "rounded-full object-cover",
              sizeClasses[size],
              className
            )}
          />
        ) : (
          <span
            className={cn(
              "flex items-center justify-center rounded-full bg-signal-amber/10 font-display font-semibold text-signal-amber",
              sizeClasses[size],
              className
            )}
          >
            {initials(name)}
          </span>
        )}
        {status && (
          <span
            className={cn(
              "absolute bottom-0 right-0 block rounded-full border-2 border-base",
              statusColors[status],
              "h-2 w-2 md:h-2.5 md:w-2.5"
            )}
          />
        )}
      </span>
    );
  }
);

Avatar.displayName = "Avatar";
