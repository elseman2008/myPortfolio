import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Clock, X } from "lucide-react";
import { search, saveSearch } from "../../utils/search";
import type { SearchResult } from "../../utils/search";
import { useUI } from "../../contexts/UIContext";
import { cn } from "../../utils/cn";

export function AdvancedSearch() {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [resultType, setResultType] = useState<
    "all" | "project" | "skill" | "capability"
  >("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      inputRef.current?.focus();
    }
  }, [isSearchOpen]);

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q.trim().length > 1) {
      const searchResults = search(q, {
        category: activeCategory ?? undefined,
        limit: 20,
      });
      setResults(searchResults);
    } else {
      setResults([]);
    }
  };

  const handleResultClick = (result: SearchResult) => {
    saveSearch(query);
    closeSearch();
    document.querySelector(result.href)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const categories = ["Projects", "Skills", "Backend Development", "Databases", "Payment Integrations", "Blockchain", "Authentication & Security", "AI & OpenAI", "Tools & DevOps", "Capabilities"];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-base-border bg-base-surface/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="border-b border-base-border p-4">
              <div className="flex items-center gap-2">
                <Search size={20} className="text-ink-muted" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search projects, skills, capabilities..."
                  value={query}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="flex-1 bg-transparent text-lg text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  onClick={closeSearch}
                  className="rounded-md p-1.5 text-ink-muted hover:bg-base-raised hover:text-ink"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg border border-base-border px-3 py-1.5 text-xs font-mono text-ink-muted transition-all duration-200",
                    showFilters && "border-signal-amber/50 bg-signal-amber/5 text-signal-amber"
                  )}
                >
                  <Filter size={12} />
                  Filters
                </button>

                <div className="flex items-center gap-1.5">
                  {(
                    ["all", "project", "skill", "capability"] as const
                  ).map((type) => (
                    <button
                      key={type}
                      onClick={() => setResultType(type)}
                      className={cn(
                        "rounded-lg border border-base-border px-3 py-1.5 text-xs font-mono text-ink-muted transition-all duration-200",
                        resultType === type &&
                          "border-signal-indigo/50 bg-signal-indigo/5 text-signal-indigo"
                      )}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <AnimatePresence>
              {showFilters && activeCategory && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-b border-base-border p-4"
                >
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() =>
                          setActiveCategory(
                            cat === activeCategory ? null : cat
                          )
                        }
                        className={cn(
                          "rounded-lg border border-base-border px-3 py-1.5 text-xs font-mono text-ink-muted transition-all duration-200",
                          activeCategory === cat &&
                            "border-signal-amber/50 bg-signal-amber/5 text-signal-amber"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                    <button
                      onClick={() => {
                        setActiveCategory(null);
                        setShowFilters(false);
                      }}
                      className="rounded-lg border border-base-border px-3 py-1.5 text-xs font-mono text-ink-muted"
                    >
                      Clear
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="max-h-96 overflow-y-auto p-2">
              {results.length > 0 ? (
                results.map((result, i) => (
                  <motion.div
                    key={result.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => handleResultClick(result)}
                    className="flex items-center gap-3 rounded-lg p-3 text-sm transition-all duration-200 hover:bg-base-raised hover:text-ink cursor-pointer"
                  >
                    <result.icon
                      size={16}
                      className="text-signal-indigo"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-ink">
                          {result.title}
                        </span>
                        <span className="rounded bg-base-border/20 px-1.5 py-0.25 font-mono text-xs text-ink-faint">
                          {result.type}
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted">
                        {result.description}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ink-faint">
                      {result.category}
                    </span>
                  </motion.div>
                ))
              ) : query.length > 1 ? (
                <div className="p-8 text-center text-ink-muted">
                  <Search size={32} className="mx-auto mb-2 opacity-30" />
                  <p className="text-sm">
                    No results found for "{query}"
                  </p>
                </div>
              ) : (
                <div className="p-8 text-center text-ink-muted">
                  <Clock size={32} className="mx-auto mb-2 opacity-30" />
                  <p className="text-sm">
                    Search projects, skills, and capabilities
                  </p>
                  <p className="mt-1 text-xs">
                    Tip: Use Cmd + K for the command palette
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
