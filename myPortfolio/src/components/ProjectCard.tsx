import { motion } from "framer-motion";
import { ExternalLink, Github, Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";
import type { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    const code = `git clone ${project.githubUrl}`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
      whileHover={{ y: -6 }}
      className={`card-hover group relative flex flex-col gap-6 p-6 sm:p-8 ${
        project.featured ? "lg:col-span-2" : ""
      }`}
    >
      {project.featured && (
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full border border-signal-amber/30 bg-signal-amber/10 px-3 py-1 font-mono text-[11px] text-signal-amber"
        >
          <Sparkles size={12} />
          Featured
        </motion.span>
      )}

      <div className="flex items-start justify-between">
        <div>
          <span className="font-mono text-sm text-ink-faint">{project.number}</span>
          <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl group-hover:text-signal-amber transition-colors">
            {project.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={handleCopyCode}
            className="rounded-lg border border-base-border bg-base-raised/60 p-1.5 text-ink-muted transition-all hover:border-signal-amber/50 hover:text-signal-amber"
            aria-label="Copy repo URL"
          >
            {copied ? (
              <Check size={14} className="text-emerald" />
            ) : (
              <Copy size={14} />
            )}
          </motion.button>
        </div>
      </div>

      <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>

      {project.aiTools && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {project.aiTools.map((tool) => (
            <motion.div
              key={tool.title}
              whileHover={{ scale: 1.02, y: -2 }}
              className="rounded-xl border border-base-border bg-base-raised/50 p-4 transition-all duration-200"
            >
              <h4 className="flex items-center gap-1.5 font-display text-sm font-semibold text-signal-amber">
                <Sparkles size={12} />
                {tool.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>
      )}

      {project.features.length > 0 && (
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-faint">
            Key Features
          </p>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {project.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 text-sm text-ink-muted"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-amber" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-ink-faint">
          My Contribution
        </p>
        <ul className="mt-3 space-y-1.5">
          {project.contribution.map((c) => (
            <li
              key={c}
              className="flex items-start gap-2 text-sm text-ink-muted"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-indigo" />
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex flex-wrap gap-3 pt-2">
        <motion.a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.03 }}
          className="btn-secondary"
        >
          <Github size={16} />
          GitHub
        </motion.a>
        {project.liveUrl && (
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            className="btn-primary"
          >
            <ExternalLink size={16} />
            Live Demo
          </motion.a>
        )}
      </div>
    </motion.article>
  );
};

export default ProjectCard;
