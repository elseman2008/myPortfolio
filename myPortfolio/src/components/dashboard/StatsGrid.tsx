import { useState, useEffect } from "react";
import { motion, useSpring } from "framer-motion";
import { projectStats } from "../../data/analytics";

export function StatsGrid() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {projectStats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-base-border bg-gradient-to-br from-signal-amber/20 to-signal-indigo/20">
                <Icon size={20} className="text-signal-amber" />
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${stat.color === "amber" ? "bg-signal-amber/10 text-signal-amber" : stat.color === "indigo" ? "bg-signal-indigo/10 text-signal-indigo" : stat.color === "emerald" ? "bg-emerald/10 text-emerald" : "bg-ruby/10 text-ruby"}`}
              >
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <AnimatedCounter value={stat.value} />
              <p className="mt-1 font-display text-xl font-semibold text-ink">
                {stat.title}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                {stat.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

function AnimatedCounter({ value }: { value: number }) {
  const spring = useSpring(0, { mass: 0.5, stiffness: 50, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = spring.on("change", (v: number) => {
      setDisplay(Math.round(v));
    });
    spring.set(value);
    return unsubscribe;
  }, [spring, value]);

  return (
    <span className="font-display text-3xl font-bold text-signal-amber">
      {display === 0 ? value : display}+
    </span>
  );
}
