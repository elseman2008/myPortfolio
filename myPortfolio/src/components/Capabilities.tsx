import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { capabilities, processSteps } from "../data/content";

const Capabilities = () => {
  return (
    <section id="capabilities" className="py-24 sm:py-28">
      <div className="section-wrap">
        <SectionHeading eyebrow="06 · Capability" heading="What I Can Build" />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -4 }}
                className="card-hover group p-6"
              >
                <motion.span
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex items-center justify-center rounded-lg border border-base-border bg-base-raised p-2 text-signal-amber group-hover:border-signal-amber/30 group-hover:bg-signal-amber/10"
                >
                  <Icon size={18} />
                </motion.span>
                <h3 className="mt-4 font-display text-base font-semibold group-hover:text-signal-amber transition-colors">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {cap.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Development approach */}
        <div className="mt-20">
          <p className="section-eyebrow">How I work</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">
            Development Approach
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            I focus on understanding the business requirement first,
            designing a clean backend workflow, implementing reliable APIs,
            testing different scenarios, and debugging edge cases before
            delivering the feature.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-2 overflow-x-auto pb-2">
            {processSteps.map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="card flex items-center gap-2 whitespace-nowrap px-4 py-2.5"
              >
                <motion.span
                  whileHover={{ scale: 1.15 }}
                  className="font-mono text-xs text-signal-amber"
                >
                  0{i + 1}
                </motion.span>
                <span className="text-sm font-medium">{step}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
