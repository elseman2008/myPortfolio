import { motion } from "framer-motion";
import { techStackData } from "../../data/analytics";
import { useInView } from "../../hooks/useInView";

export function ProjectChart() {
  const [ref, inView] = useInView({ threshold: 0.2, once: true });

  const total = techStackData.reduce((sum, d) => sum + d.value, 0);

  // Donut chart with SVG
  const radius = 70;
  const strokeWidth = 16;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  const arcs = techStackData.map((d) => {
    const fraction = d.value / total;
    const dashoffset = circumference * (1 - fraction);
    const currentOffset = offset;
    offset += circumference * fraction;
    return { ...d, dashoffset: currentOffset, dasharray: circumference };
  });

  // Legend items
  const legendCols = Math.ceil(arcs.length / 2);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="card p-8"
    >
      <h3 className="mb-5 font-display text-lg font-semibold text-ink">
        Technology Distribution
      </h3>

      <div className="flex flex-wrap items-center justify-center gap-6">
        {/* Donut chart */}
        <div className="relative flex h-48 w-48 shrink-0 items-center justify-center">
          <svg width="192" height="192" viewBox="0 0 192 192" className="-rotate-90">
            {arcs.map((arc, i) => (
              <motion.circle
                key={arc.name}
                cx="96"
                cy="96"
                r={radius}
                strokeWidth={strokeWidth}
                fill="transparent"
                stroke={arc.color}
                strokeDasharray={arc.dasharray}
                strokeDashoffset={inView ? arc.dashoffset : circumference}
                strokeLinecap="round"
                style={{
                  transition: "stroke-dashoffset 0.8s ease-out",
                  transitionDelay: `${i * 0.1}s`,
                }}
                transform="rotate(90 96 96)"
              />
            ))}
          </svg>
          <div className="absolute text-center">
            <span className="font-display text-2xl font-bold text-ink">{arcs.length}</span>
            <p className="font-mono text-xs text-ink-muted">technologies</p>
          </div>
        </div>

        {/* Legend */}
        <div className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-2">
          {arcs.map((arc, i) => (
            <motion.div
              key={arc.name}
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
              transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
              className="flex min-w-0 items-center gap-2"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: arc.color }}
              />
              <span className="min-w-0 truncate font-mono text-xs text-ink-muted">
                {arc.name}
              </span>
              <span className="shrink-0 font-mono text-xs font-medium text-ink">
                {arc.value}%
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}