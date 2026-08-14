import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { aiTools } from "../data/content";

const AISection = () => {
  return (
    <section id="ai-tools" className="py-24 sm:py-28">
      <div className="section-wrap">
        <SectionHeading eyebrow="05 · Workflow" heading="AI Tools I Use" />
        <p className="mt-4 max-w-2xl text-sm text-ink-muted sm:text-base">
          Tools I use in my day-to-day development workflow — not products
          I&apos;ve built.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {aiTools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-hover group relative overflow-hidden p-6"
              >
                <motion.div
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-signal-indigo/10 blur-2xl"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex items-center justify-center rounded-lg border border-base-border bg-base-raised p-2 text-signal-indigo group-hover:border-signal-indigo/30 group-hover:bg-signal-indigo/10"
                >
                  <Icon size={18} />
                </motion.span>
                <h3 className="mt-4 font-display text-base font-semibold group-hover:text-signal-indigo transition-colors">
                  {tool.name}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {tool.items.map((item, j) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -6 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: j * 0.05 }}
                      className="text-xs text-ink-muted"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AISection;
