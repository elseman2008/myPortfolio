import { ChevronRight } from "lucide-react";
import { cn } from "../../utils/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ElementType;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex items-center gap-1 font-mono text-sm text-ink-muted",
        className
      )}
    >
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-1.5">
          {i > 0 && (
            <ChevronRight size={14} className="text-ink-faint" />
          )}
          {item.href ? (
            <a
              href={item.href}
              className="transition-colors hover:text-signal-amber"
            >
              {item.icon && (
                <item.icon size={14} className="inline mr-1" />
              )}
              {item.label}
            </a>
          ) : (
            <span className="text-ink-muted">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
