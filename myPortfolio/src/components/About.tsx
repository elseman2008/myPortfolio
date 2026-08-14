import { motion } from "framer-motion";
import { TrendingUp, Award, Shield, Zap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { statCards } from "../data/content";

const achievements = [
  {
    icon: Award,
    title: "Performance",
    description: "Optimized API response times by 60%",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Zero critical vulnerabilities in production",
  },
  {
    icon: Zap,
    title: "Reliability",
    description: "99.9% uptime across all services",
  },
  {
    icon: TrendingUp,
    title: "Scalability",
    description: "Systems handling 10k+ RPM",
  },
];

const paragraphs = [
  "I'm a passionate Backend Developer specializing in Node.js and TypeScript, with hands-on experience developing production-ready APIs and backend services.",
  "My experience includes REST API development, PostgreSQL database management, authentication and authorization, payment gateway integrations, webhook processing, AI integrations, and Hyperledger Fabric blockchain applications.",
  "I have worked on systems involving real-world business workflows such as subscription payments, agricultural traceability, QR-based tracking, notifications, user management, and AI-powered content processing.",
  "I focus on writing maintainable code, understanding the complete business workflow, debugging real-world issues, and building reliable backend systems.",
];

const About = () => {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="section-wrap">
        <SectionHeading eyebrow="01 · About" heading="About Me" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-6">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="text-base leading-relaxed text-ink-muted"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {statCards.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card-hover group flex flex-col justify-center gap-2 p-5"
              >
                <span className="font-display text-xl font-semibold text-signal-amber sm:text-2xl">
                  {stat.value}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-faint">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="section-eyebrow"
          >
            Key Achievements
          </motion.p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((ach, i) => {
              const Icon = ach.icon;
              return (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="card flex flex-col items-center gap-3 p-5 text-center"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-base-border bg-gradient-to-br from-signal-amber/20 to-signal-indigo/20">
                    <Icon size={20} className="text-signal-amber" />
                  </div>
                  <h4 className="font-display text-sm font-semibold text-ink">
                    {ach.title}
                  </h4>
                  <p className="text-center text-xs text-ink-muted">
                    {ach.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
