import { type CSSProperties, type HTMLAttributes, forwardRef } from "react";
import { cn } from "../../utils/cn";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "rect" | "circle";
  width?: string | number;
  height?: string | number;
  animation?: boolean;
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = "rect", width, height, animation = true }, ref) => {
    const style: CSSProperties = { width, height };

    const baseClasses = cn(
      "rounded-lg bg-base-raised/60",
      animation &&
        "animate-pulse",
      className
    );

    if (variant === "text") {
      return (
        <div
          ref={ref}
          className={cn(baseClasses, "h-4 w-full max-w-[200px]")}
          style={style}
        />
      );
    }

    if (variant === "circle") {
      return (
        <div
          ref={ref}
          className={cn(baseClasses, "rounded-full")}
          style={style}
        />
      );
    }

    return <div ref={ref} className={baseClasses} style={style} />;
  }
);

Skeleton.displayName = "Skeleton";

export function SkeletonText({
  lines = 3,
  className,
}: { lines?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="text"
          width={i === lines - 1 ? "60%" : "100%"}
          height={4}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({
  showAvatar = false,
}: {
  showAvatar?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 p-6">
      {showAvatar && (
        <div className="flex items-center gap-3">
          <Skeleton variant="circle" width={40} height={40} />
          <Skeleton variant="text" width={120} height={4} />
        </div>
      )}
      <Skeleton variant="text" width="100%" height={4} />
      <Skeleton variant="text" width="100%" height={4} />
      <Skeleton variant="text" width="80%" height={4} />
      <div className="mt-4 flex gap-2">
        <Skeleton variant="rect" width={80} height={32} />
        <Skeleton variant="rect" width={80} height={32} />
      </div>
    </div>
  );
}
