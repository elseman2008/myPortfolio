import { motion, AnimatePresence } from "framer-motion";
import { Keyboard, X } from "lucide-react";
import { useUI } from "../../contexts/UIContext";

interface KeyComboProps {
  keys: string[];
  label: string;
  description?: string;
}

function KeyCombo({ keys, label, description }: KeyComboProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-base-border p-3">
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-border bg-base-raised">
          <Keyboard size={14} className="text-signal-indigo" />
        </div>
        <div>
          <span className="text-sm font-medium text-ink">{label}</span>
          {description && (
            <p className="text-xs text-ink-muted">{description}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-0.5">
        {keys.map((key, i) => (
          <kbd
            key={i}
            className="rounded bg-base-border/30 px-1.5 py-0.5 font-mono text-xs text-ink-muted"
          >
            {key}
          </kbd>
        ))}
      </div>
    </div>
  );
}

export function KeyboardShortcutsModal() {
  const { isKeyboardShortcutsOpen, closeKeyboardShortcuts } = useUI();

  const shortcutGroups = [
    {
      title: "Navigation",
      items: [
        { keys: ["Cmd", "K"], label: "Open Command Palette" },
        { keys: ["Cmd", ","], label: "Open Settings" },
        { keys: ["Cmd", "Shift", "N"], label: "Toggle Notifications" },
        { keys: ["Cmd", "Shift", "J"], label: "Toggle AI Assistant" },
      ],
    },
    {
      title: "Section Navigation",
      items: [
        { keys: ["G", "H"], label: "Go to Home" },
        { keys: ["G", "P"], label: "Go to Projects" },
        { keys: ["G", "C"], label: "Go to Contact" },
      ],
    },
    {
      title: "Search & Tools",
      items: [
        { keys: ["S"], label: "Focus Search" },
        { keys: ["M"], label: "Toggle Theme" },
        { keys: ["Esc"], label: "Close active panel" },
      ],
    },
  ];

  return (
    <AnimatePresence>
      {isKeyboardShortcutsOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-2xl rounded-2xl border border-base-border bg-base-surface/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-base-border p-4">
              <div className="flex items-center gap-3">
                <Keyboard size={20} />
                <h3 className="font-display text-lg font-semibold text-ink">
                  Keyboard Shortcuts
                </h3>
              </div>
              <button
                onClick={closeKeyboardShortcuts}
                className="rounded-md p-1.5 text-ink-muted hover:bg-base-raised hover:text-ink"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-6">
              <div className="space-y-8">
                {shortcutGroups.map((group) => (
                  <div key={group.title}>
                    <h4 className="mb-3 font-display text-sm font-semibold text-ink-muted">
                      {group.title}
                    </h4>
                    <div className="space-y-2">
                      {group.items.map((item) => (
                        <KeyCombo
                          key={item.label}
                          keys={item.keys}
                          label={item.label}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-base-border p-4">
              <p className="font-mono text-xs text-ink-faint">
                Press <kbd className="rounded bg-base-raised px-1.5 py-0.5">Esc</kbd> to close
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
