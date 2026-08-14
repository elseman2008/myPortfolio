import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "../data/config";

const techHighlights = ["Node.js", "TypeScript", "PostgreSQL", "REST APIs"];

const responseLines = [
  { key: '"status"', value: '"200 OK"' },
  { key: '"service"', value: '"backend-api"' },
  { key: '"stack"', value: '["node", "typescript", "postgres"]' },
  { key: '"payments"', value: '["stripe", "paypal"]' },
  { key: '"blockchain"', value: '"hyperledger-fabric"' },
  { key: '"ai"', value: '"openai"' },
  { key: '"uptime"', value: '"2+ years"' },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="section-wrap grid w-full items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-base-border/50 bg-base-surface/70 px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-amber/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-amber" />
            </span>
            <span className="font-mono text-xs text-ink-muted">
              {siteConfig.availability}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 text-xl font-medium text-ink-muted sm:text-2xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-ink">{siteConfig.name}</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-1 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Backend Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            I build scalable backend systems, REST APIs, payment integrations,
            AI-powered tools, and blockchain-based applications using modern
            technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-6 flex flex-wrap items-center gap-2 font-mono text-sm text-signal-amber"
          >
            {techHighlights.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.32 + i * 0.06 }}
                className="flex items-center gap-2"
              >
                {tech}
                {i < techHighlights.length - 1 && (
                  <span className="text-ink-faint">·</span>
                )}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary w-full sm:w-auto"
            >
              View Projects
              <ArrowRight size={16} />
            </a>
            <a
              href={siteConfig.resumeUrl}
              download
              className="btn-secondary w-full sm:w-auto"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 flex items-center gap-5"
          >
            <motion.a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              whileHover={{ scale: 1.1, rotate: 3 }}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-base-border bg-base-raised/60 text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:bg-signal-amber/10 hover:text-signal-amber"
            >
              <Github size={18} />
            </motion.a>
            <motion.a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              whileHover={{ scale: 1.1, rotate: 3 }}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-base-border bg-base-raised/60 text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:bg-signal-amber/10 hover:text-signal-amber"
            >
              <Linkedin size={18} />
            </motion.a>
            <motion.a
              href={`mailto:${siteConfig.email}`}
              aria-label="Send email"
              whileHover={{ scale: 1.1, rotate: 3 }}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-base-border bg-base-raised/60 text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:bg-signal-amber/10 hover:text-signal-amber"
            >
              <Mail size={18} />
            </motion.a>
          </motion.div>
        </div>

        {/* Right: signature animated terminal panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-signal-amber/20 to-signal-indigo/20 blur-3xl" />
          <div className="glass-card relative overflow-hidden shadow-2xl shadow-black/40">
            <div className="flex items-center gap-1.5 border-b border-base-border bg-base-raised/60 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-3 font-mono text-xs text-ink-faint">
                GET /api/v1/developer
              </span>
            </div>
            <div className="p-5 font-mono text-[13px] leading-relaxed">
              <p className="text-ink-faint">{"{"}</p>
              {responseLines.map((line, i) => (
                <motion.p
                  key={line.key}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.12 }}
                  className="pl-4"
                >
                  <span className="text-signal-indigo">{line.key}</span>
                  <span className="text-ink-faint">: </span>
                  <span className="text-signal-amber">{line.value}</span>
                  {i < responseLines.length - 1 && (
                    <span className="text-ink-faint">,</span>
                  )}
                </motion.p>
              ))}
              <p className="text-ink-faint">
                {"}"}
                <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-signal-amber align-middle" />
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
