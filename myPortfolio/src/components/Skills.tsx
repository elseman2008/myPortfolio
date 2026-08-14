import { motion } from "framer-motion";
import { ProgressBar } from "./ui/ProgressBar";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="py-24 sm:py-28">
      <div className="section-wrap">
        <SectionHeading eyebrow="02 · Skills" heading="What I Work With" />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -4 }}
                className="card-hover group p-6"
              >
                <div className="flex items-center gap-3">
                  <motion.span
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-border bg-base-raised transition-colors group-hover:border-signal-amber/30 group-hover:bg-signal-amber/10"
                  >
                    <Icon size={18} className="text-signal-amber" />
                  </motion.span>
                  <h3 className="font-display text-base font-semibold">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill, j) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: j * 0.02 }}
                      className="tag"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>

                <ProgressBar
                  value={category.skills.length * 15}
                  max={100}
                  size="sm"
                  color={i % 3 === 0 ? "amber" : i % 3 === 1 ? "indigo" : "emerald"}
                  className="mt-4"
                  showValue={false}
                  animated
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
