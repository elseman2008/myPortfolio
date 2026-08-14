import { motion } from "framer-motion";
import {
  Lightbulb,
  ExternalLink,
  FileText,
  Download,
  Github,
} from "lucide-react";

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  action: string;
  icon: React.ElementType;
  priority: "high" | "medium" | "low";
  href?: string;
}

const recommendations: Recommendation[] = [
  {
    id: "1",
    title: "Download Latest Resume",
    description:
      "Your resume was last updated 3 months ago. Download the latest version.",
    action: "Download",
    icon: Download,
    priority: "high",
    href: "/resume.pdf",
  },
  {
    id: "2",
    title: "View AI Tools Project",
    description:
      "The AI Tools Platform has 6 tools with new prompt optimizations.",
    action: "View Project",
    icon: Github,
    priority: "medium",
    href: "#projects",
  },
  {
    id: "3",
    title: "Check Analytics Dashboard",
    description:
      "New activity metrics and skill proficiency data available.",
    action: "Open Dashboard",
    icon: FileText,
    priority: "medium",
    href: "#dashboard",
  },
];

const priorityConfig: Record<string, string> = {
  high: "bg-ruby/10 border-ruby/30 text-ruby",
  medium: "bg-signal-amber/10 border-signal-amber/30 text-signal-amber",
  low: "bg-signal-indigo/10 border-signal-indigo/30 text-signal-indigo",
};

export function RecommendedActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="card p-6"
    >
      <div className="mb-5 flex items-center gap-2">
        <Lightbulb size={18} className="text-signal-amber" />
        <h3 className="font-display text-lg font-semibold text-ink">
          Recommended Actions
        </h3>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec, i) => {
          const Icon = rec.icon;
          return (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="group flex items-center gap-3 rounded-xl border border-base-border p-3.5 transition-all duration-200 hover:border-signal-amber/30 hover:bg-base-raised/40"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${priorityConfig[rec.priority]}`}
              >
                <Icon size={16} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="truncate font-display text-sm font-semibold text-ink">
                    {rec.title}
                  </h4>
                  <span
                    className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[9px] font-medium uppercase ${priorityConfig[rec.priority]}`}
                  >
                    {rec.priority}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-5 text-ink-muted">
                  {rec.description}
                </p>
              </div>

              {rec.href && (
                <a
                  href={rec.href}
                  target={rec.href.startsWith("http") ? "_blank" : "_self"}
                  rel={rec.href.startsWith("http") ? "noreferrer" : undefined}
                  className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-base-border bg-base-raised/70 px-2.5 py-1.5 text-[11px] font-medium text-ink transition-all duration-200 hover:border-signal-amber/50 hover:text-signal-amber"
                >
                  <ExternalLink size={12} />
                  {rec.action}
                </a>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
