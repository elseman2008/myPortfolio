import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, SortAsc, SortDesc } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";
import { additionalExperience } from "../data/content";

type SortOption = "default" | "title-asc" | "title-desc";

const Projects = () => {
  const [filter, setFilter] = useState<string>("all");
  const [sort, setSort] = useState<SortOption>("default");

  const categories = [
    { id: "all", label: "All" },
    { id: "blockchain", label: "Blockchain" },
    { id: "payments", label: "Payments" },
    { id: "ai", label: "AI Tools" },
    { id: "auth", label: "Authentication" },
  ];

  const getCategoryForProject = (project: (typeof projects)[0]) => {
    if (project.title.includes("FoodTraze") || project.title.includes("Traceability"))
      return "blockchain";
    if (project.title.includes("Payment")) return "payments";
    if (project.title.includes("AI")) return "ai";
    if (project.title.includes("Authentication")) return "auth";
    return "all";
  };

  const filteredAndSorted = useMemo(() => {
    let result = projects.filter((p) => {
      if (filter === "all") return true;
      return getCategoryForProject(p) === filter;
    });

    switch (sort) {
      case "title-asc":
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "title-desc":
        result = [...result].sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    return result;
  }, [filter, sort]);

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="section-wrap">
        <SectionHeading eyebrow="04 · Work" heading="Featured Projects" />

        {/* Filters & Sort */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-ink-muted" />
            <span className="font-mono text-xs text-ink-faint">Filter:</span>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all duration-200 ${
                    filter === cat.id
                      ? "border-signal-amber bg-signal-amber/10 text-signal-amber"
                      : "border-base-border text-ink-muted hover:border-signal-amber/30 hover:text-signal-amber"
                  }}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-ink-faint">Sort:</span>
            <button
              onClick={() =>
                setSort(
                  sort === "title-asc"
                    ? "title-desc"
                    : sort === "title-desc"
                      ? "default"
                      : "title-asc"
                )
              }
              className="flex items-center gap-1.5 rounded-lg border border-base-border bg-base-raised/60 px-3 py-1.5 font-mono text-xs text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:text-signal-amber"
            >
              {sort === "title-asc" ? <SortAsc size={12} /> : <SortDesc size={12} />}
              {sort === "title-asc"
                ? "A-Z"
                : sort === "title-desc"
                  ? "Z-A"
                  : "Default"}
            </button>
          </div>

          <span className="font-mono text-xs text-ink-faint">
            {filteredAndSorted.length} project
            {filteredAndSorted.length !== 1 ? "s" : ""}
          </span>
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence>
          {filteredAndSorted.length > 0 ? (
            <motion.div
              key="projects-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-8 grid gap-6 lg:grid-cols-2"
            >
              {filteredAndSorted.map((project, i) => (
                <ProjectCard
                  key={project.number}
                  project={project}
                  index={i}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-12 py-16 text-center"
            >
              <p className="text-ink-muted">No projects found in this category.</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Other Backend Experience */}
        <div className="mt-20">
          <p className="section-eyebrow">Also worth mentioning</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">
            Other Backend Experience
          </h3>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {additionalExperience.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="card-hover group p-6"
                >
                  <div className="flex items-center gap-3">
                    <motion.span
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-border bg-base-raised transition-colors group-hover:border-signal-indigo/30 group-hover:bg-signal-indigo/10"
                    >
                      <Icon size={16} className="text-signal-indigo" />
                    </motion.span>
                    <h4 className="font-display text-sm font-semibold">
                      {card.title}
                    </h4>
                  </div>
                  <ul className="mt-4 space-y-1.5">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="text-xs leading-relaxed text-ink-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
