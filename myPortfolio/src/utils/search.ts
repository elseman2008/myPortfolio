import type { LucideIcon } from "lucide-react";
import { Package, Code, Zap } from "lucide-react";
import { projects } from "../data/projects";
import { skillCategories } from "../data/skills";
import { capabilities } from "../data/content";

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  href: string;
  type: "project" | "skill" | "capability";
  tags?: string[];
  icon: LucideIcon;
}

export interface SearchOptions {
  category?: string;
  limit?: number;
}

const typeIcons: Record<SearchResult["type"], LucideIcon> = {
  project: Package,
  skill: Code,
  capability: Zap,
};

const allResults: SearchResult[] = [
  ...projects.map((p) => ({
    id: `project-${p.number}`,
    title: p.title,
    description: p.description,
    category: "Projects",
    href: "#projects",
    type: "project" as const,
    tags: p.tech,
    icon: typeIcons.project,
  })),
  ...skillCategories.flatMap((cat) =>
    cat.skills.map((skill) => ({
      id: `skill-${cat.title}-${skill}`,
      title: skill,
      description: `Part of ${cat.title} category`,
      category: cat.title,
      href: "#skills",
      type: "skill" as const,
      tags: [cat.title],
      icon: typeIcons.skill,
    }))
  ),
  ...capabilities.map((cap) => ({
    id: `cap-${cap.title}`,
    title: cap.title,
    description: cap.description,
    category: "Capabilities",
    href: "#capabilities",
    type: "capability" as const,
    tags: [cap.title],
    icon: typeIcons.capability,
  })),
];

export function search(query: string, options: SearchOptions = {}): SearchResult[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const { category, limit = 10 } = options;

  return allResults
    .filter((r) => {
      const matchesQuery =
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        (r.tags?.some((t) => t.toLowerCase().includes(q)) ?? false);
      const matchesCategory = category ? r.category === category : true;
      return matchesQuery && matchesCategory;
    })
    .sort((a, b) => {
      const aExact = a.title.toLowerCase().startsWith(q) ? 1 : 0;
      const bExact = b.title.toLowerCase().startsWith(q) ? 1 : 0;
      return bExact - aExact;
    })
    .slice(0, limit);
}

export function getFilteredCategories(): string[] {
  return Array.from(new Set(allResults.map((r) => r.category)));
}

export function getRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("search-history") || "[]");
  } catch {
    return [];
  }
}

export function saveSearch(query: string) {
  if (typeof window === "undefined") return;
  const history = getRecentSearches();
  const updated = [query, ...history.filter((h) => h !== query)].slice(0, 10);
  localStorage.setItem("search-history", JSON.stringify(updated));
}

export function clearSearchHistory() {
  localStorage.removeItem("search-history");
}
