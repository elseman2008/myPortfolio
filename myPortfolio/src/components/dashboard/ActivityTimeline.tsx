import { motion } from "framer-motion";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";
import { timelineItems } from "../../data/analytics";
import { useInView } from "../../hooks/useInView";

export function ActivityTimeline() {
  const [ref, inView] = useInView({ threshold: 0.1, once: true });

  const statusIcons = {
    completed: CheckCircle,
    "in-progress": Clock,
    planned: AlertCircle,
  };

  const statusColors = {
    completed: "text-emerald",
    "in-progress": "text-signal-amber",
    planned: "text-ink-muted",
  };

  const statusBg = {
    completed: "bg-emerald/10",
    "in-progress": "bg-signal-amber/10",
    planned: "bg-base-raised/80",
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="card p-6"
    >
      <h3 className="mb-5 font-display text-lg font-semibold text-ink">
        Activity Timeline
      </h3>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute top-4 bottom-0 left-5 w-px bg-base-border" />

        <div className="space-y-6">
          {timelineItems.map((item, i) => {
            const Icon = statusIcons[item.status];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative flex gap-4"
              >
                <div
                  className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${statusBg[item.status]}`}
                >
                  <Icon size={18} className={statusColors[item.status]} />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-display text-sm font-semibold text-ink">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-ink-faint">
                      {item.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
