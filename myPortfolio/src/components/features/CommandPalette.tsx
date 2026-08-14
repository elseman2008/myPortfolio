import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Command,
  ArrowRight,
  Clock,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { navCommands } from "../../data/shortcuts";
import type { CommandItem } from "../../data/shortcuts";
import { search, getRecentSearches } from "../../utils/search";
import type { SearchResult } from "../../utils/search";
import { useUI } from "../../contexts/UIContext";
import { cn } from "../../utils/cn";

interface PaletteItem {
  id: string;
  label: string;
  description?: string;
  icon: LucideIcon;
  section: string;
  href?: string;
}

function toPaletteItem(cmd: CommandItem): PaletteItem {
  return {
    id: cmd.id,
    label: cmd.label,
    description: cmd.description,
    icon: cmd.icon,
    section: cmd.section,
    href: undefined,
  };
}

function searchToPaletteItem(r: SearchResult): PaletteItem {
  return {
    id: r.id,
    label: r.title,
    description: r.description,
    icon: r.icon,
    section: r.category,
    href: r.href,
  };
}

export function CommandPalette() {
  const { isCommandPaletteOpen, closeCommandPalette } = useUI();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PaletteItem[]>([]);
  const [showHistory, setShowHistory] = useState(true);
  const inputRef = useCallback(
    (node: HTMLInputElement | null) => {
      if (node) {
        node.focus();
      }
    },
    []
  );

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery("");
      setResults([]);
      setShowHistory(true);
    }
  }, [isCommandPaletteOpen]);

  useEffect(() => {
    if (query.trim()) {
      setShowHistory(false);
      const searchResults = search(query, { limit: 8 });

      const commandResults = navCommands
        .filter(
          (cmd) =>
            cmd.label.toLowerCase().includes(query.toLowerCase()) ||
            (cmd.description?.toLowerCase() ?? "").includes(
              query.toLowerCase()
            ) ||
            (cmd.keywords?.some((kw) =>
              kw.toLowerCase().includes(query.toLowerCase())
            ) ?? false)
        )
        .slice(0, 4);

      setResults([
        ...commandResults.map(toPaletteItem),
        ...searchResults.map(searchToPaletteItem),
      ]);
    } else {
      setShowHistory(true);
      setResults([]);
    }
  }, [query]);

  const handleNavigate = (href: string) => {
    closeCommandPalette();
    setQuery("");
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const recentSearches = getRecentSearches().slice(0, 5);

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh]"
        >
          <motion.div
            layoutId="command-palette"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-base-border bg-base-surface/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="border-b border-base-border p-3">
              <div className="flex items-center gap-2">
                <Search size={18} className="text-ink-muted" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && results.length > 0) {
                      const first = results[0];
                      if (first.href) {
                        handleNavigate(first.href);
                      }
                    }
                  }}
                />
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs text-ink-faint">
                    ESC
                  </span>
                  <X size={14} className="text-ink-faint" />
                </div>
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {showHistory && query === "" && recentSearches.length > 0 && (
                <>
                  <p className="px-3 py-2 font-mono text-xs text-ink-faint">
                    Recent searches
                  </p>
                  {recentSearches.map((term) => (
                    <div
                      key={term}
                      onClick={() => setQuery(term)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-muted hover:bg-base-raised hover:text-ink"
                    >
                      <Clock size={14} />
                      {term}
                    </div>
                  ))}
                </>
              )}

              {results.length > 0 && (
                <>
                  {query === "" && showHistory && recentSearches.length > 0 && (
                    <div className="border-t border-base-border my-1" />
                  )}
                  {query === "" && (
                    <p className="px-3 py-2 font-mono text-xs text-ink-faint">
                      Navigate
                    </p>
                  )}
                  {results.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => {
                        if (item.href) {
                          handleNavigate(item.href);
                        }
                      }}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-150",
                        "hover:bg-base-raised hover:text-ink"
                      )}
                    >
                      <item.icon
                        size={16}
                        className="text-signal-indigo"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-ink">
                            {item.label}
                          </span>
                          <span className="rounded bg-base-raised px-1.5 py-0.25 font-mono text-xs text-ink-faint">
                            {item.section}
                          </span>
                        </div>
                        {item.description && (
                          <p className="text-xs text-ink-muted">
                            {item.description}
                          </p>
                        )}
                      </div>
                      {item.href && (
                        <ArrowRight size={14} className="text-ink-faint" />
                      )}
                    </motion.div>
                  ))}
                </>
              )}

              {query && results.length === 0 && (
                <div className="p-6 text-center text-ink-muted">
                  <Search size={32} className="mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No results found for "{query}"</p>
                  <p className="mt-1 text-xs">
                    Try searching for projects, skills, or capabilities
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-base-border px-3 py-2">
              <div className="flex items-center justify-between text-xs text-ink-faint">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Command size={12} />
                    Enter to navigate
                  </span>
                  <span>Esc to close</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="rounded bg-base-raised px-1.5 py-0.5 font-mono">
                    ⌘
                  </kbd>
                  <kbd className="rounded bg-base-raised px-1.5 py-0.5 font-mono">
                    K
                  </kbd>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
