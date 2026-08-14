import { motion } from "framer-motion";
import { skillStats } from "../../data/analytics";
import { useInView } from "../../hooks/useInView";

export function SkillChart() {
  const [ref, inView] = useInView({ threshold: 0.2, once: true });
  const maxValue = Math.max(...skillStats.map((s) => s.value));

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="card p-6"
    >
      <h3 className="mb-5 font-display text-lg font-semibold text-ink">
        Skill Proficiency
      </h3>

      <div className="space-y-4">
        {skillStats.map((skill, i) => {
          const widthPercent = (skill.value / maxValue) * 100;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-center gap-3"
            >
              <span className="w-24 shrink-0 font-mono text-xs text-ink-muted">
                {skill.name}
              </span>

              <div className="relative flex-1">
                <div className="h-3 w-full rounded-full bg-base-raised/80">
                  <motion.div
                    className="relative h-3 rounded-full"
                    style={{
                      background:
                        skill.color === "amber"
                          ? "linear-gradient(90deg, #F0A93A, #B97F27)"
                          : skill.color === "indigo"
                            ? "linear-gradient(90deg, #6E7BFF, #4A52B0)"
                            : skill.color === "emerald"
                              ? "linear-gradient(90deg, #10B981, #0D9488)"
                              : "linear-gradient(90deg, #F43F5E, #E11D48)",
                    }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${widthPercent}%` } : { width: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.06,
                      ease: "easeOut",
                    }}
                  />
                </div>
                <span className="absolute -top-5 right-0 font-mono text-xs text-ink-muted">
                  {skill.value}%
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
