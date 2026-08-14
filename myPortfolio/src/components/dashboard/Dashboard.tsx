import { motion } from "framer-motion";
import { StatsGrid } from "./StatsGrid";
import { SkillChart } from "./SkillChart";
import { ProjectChart } from "./ProjectChart";
import { ActivityTimeline } from "./ActivityTimeline";
import { RecommendedActions } from "./RecommendedActions";
import SectionHeading from "../SectionHeading";

export function Dashboard() {
  return (
    <section id="dashboard" className="py-24 sm:py-28">
      <div className="section-wrap">
        <SectionHeading eyebrow="05 · Analytics" heading="Performance Dashboard" />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 max-w-2xl text-sm text-ink-muted sm:text-base"
        >
          Interactive metrics, skill proficiency charts, and activity timelines
          showcasing my backend development experience and project portfolio.
        </motion.p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-8">
            <StatsGrid />
            <div className="grid gap-8 xl:grid-cols-2">
              <SkillChart />
              <ProjectChart />
            </div>
          </div>

          <div className="space-y-8">
            <RecommendedActions />
            <ActivityTimeline />
          </div>
        </div>
      </div>
    </section>
  );
}
