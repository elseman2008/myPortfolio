import { motion } from "framer-motion";
import { CheckCircle2, Calendar, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { responsibilities } from "../data/content";
import { siteConfig } from "../data/config";

const Experience = () => {
  return (
    <section id="experience" className="py-24 sm:py-28">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="03 · Experience"
          heading="Professional Experience"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Role summary card */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="card p-6 lg:sticky lg:top-24 lg:self-start"
          >
            <p className="section-eyebrow">Role</p>
            <h3 className="mt-2 font-display text-xl font-semibold">
              {siteConfig.role}
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-base-border bg-base-raised px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                <span className="font-mono text-xs text-ink-muted">
                  {siteConfig.experience}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-ink-muted">
                <MapPin size={14} />
                {siteConfig.location}
              </div>
              <div className="flex items-center gap-2 text-sm text-ink-muted">
                <Calendar size={14} />
                Full-time · On-site / Remote
              </div>
            </div>
          </motion.div>

          {/* Responsibilities timeline */}
          <div className="relative space-y-4 pl-0 lg:border-l lg:pl-8">
            <div className="absolute top-0 bottom-0 left-5 w-px bg-base-border lg:left-0" />

            {responsibilities.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: (i % 6) * 0.06 }}
                className="card flex items-start gap-3 p-4"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-signal-amber"
                />
                <p className="text-sm leading-relaxed text-ink-muted">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
