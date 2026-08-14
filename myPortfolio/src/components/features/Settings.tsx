import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  X,
  Sun,
  Moon,
  Bell,
  Smartphone,
  Save,
  RotateCcw,
  Palette,
  Keyboard,
  Shield,
  Globe,
  Download,
  Sparkles,
} from "lucide-react";
import { useUI } from "../../contexts/UIContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useSettings } from "../../contexts/SettingsContext";
import { useToast } from "../../contexts/ToastContext";
import { siteConfig } from "../../data/config";
import { cn } from "../../utils/cn";
import { shortcuts } from "../../data/shortcuts";

type SettingsTab =
  | "profile"
  | "appearance"
  | "notifications"
  | "privacy"
  | "preferences"
  | "shortcuts";

const tabs: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "Profile", icon: Settings },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy", icon: Shield },
  { id: "preferences", label: "Preferences", icon: Globe },
  { id: "shortcuts", label: "Keyboard", icon: Keyboard },
];

export function SettingsPanel() {
  const { isSettingsOpen, closeSettings } = useUI();
  const { theme, setTheme } = useTheme();
  const { settings, updateSettings, resetSettings } = useSettings();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  const handleSave = () => {
    addToast({
      message: "Settings saved successfully",
      type: "success",
    });
  };

  const handleReset = () => {
    resetSettings();
    addToast({
      message: "Settings reset to defaults",
      type: "info",
    });
  };

  return (
    <AnimatePresence>
      {isSettingsOpen && (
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
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-base-border bg-base-surface/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-base-border p-4">
              <div className="flex items-center gap-3">
                <Settings size={20} />
                <h3 className="font-display text-lg font-semibold text-ink">
                  Settings
                </h3>
              </div>
              <button
                onClick={closeSettings}
                className="rounded-md p-1.5 text-ink-muted hover:bg-base-raised hover:text-ink"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex h-[calc(100vh-130px)] min-h-[500px]">
              {/* Sidebar tabs */}
              <div className="w-52 shrink-0 overflow-y-auto border-r border-base-border">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-all duration-200",
                        isActive
                          ? "border-r-2 border-signal-amber bg-base-raised/40 text-ink"
                          : "text-ink-muted hover:bg-base-raised hover:text-ink"
                      )}
                    >
                      <Icon size={16} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab content */}
              <div className="flex-1 overflow-y-auto p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    {renderTabContent(activeTab)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-base-border p-4">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 rounded-lg border border-base-border px-4 py-2 text-sm text-ink-muted transition-all hover:bg-base-raised"
              >
                <RotateCcw size={14} />
                Reset to defaults
              </button>
              <button
                onClick={handleSave}
                className="btn-primary"
              >
                <Save size={16} />
                Save changes
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  function renderTabContent(tab: SettingsTab) {
    switch (tab) {
      case "profile":
        return (
          <>
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-base-border bg-gradient-to-br from-signal-amber/20 to-signal-indigo/20">
                  <span className="font-display text-3xl font-bold text-signal-amber">
                    {siteConfig.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-ink">
                  {siteConfig.name}
                </h4>
                <p className="text-sm text-ink-muted">{siteConfig.role}</p>
                <p className="mt-1 text-xs text-ink-faint">
                  {siteConfig.location} · {siteConfig.availability}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-ink-faint">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue={siteConfig.name}
                  className="w-full rounded-lg border border-base-border bg-base-raised/60 px-4 py-2.5 text-sm text-ink focus:border-signal-amber/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-ink-faint">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue={siteConfig.email}
                  className="w-full rounded-lg border border-base-border bg-base-raised/60 px-4 py-2.5 text-sm text-ink focus:border-signal-amber/60 focus:outline-none"
                />
              </div>
            </div>
          </>
        );

      case "appearance":
        return (
          <>
            <div>
              <h4 className="mb-4 font-display text-sm font-semibold text-ink">
                Theme
              </h4>
              <div className="flex gap-3">
                <button
                  onClick={() => setTheme("light")}
                  className={cn(
                    "flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm transition-all",
                    theme === "light"
                      ? "border-signal-amber bg-signal-amber/10 text-signal-amber"
                      : "border-base-border text-ink hover:bg-base-raised"
                  )}
                >
                  <Sun size={16} />
                  Light
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={cn(
                    "flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm transition-all",
                    theme === "dark"
                      ? "border-signal-amber bg-signal-amber/10 text-signal-amber"
                      : "border-base-border text-ink hover:bg-base-raised"
                  )}
                >
                  <Moon size={16} />
                  Dark
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-base-border p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-base-raised">
                  <Palette size={16} className="text-signal-indigo" />
                </div>
                <div>
                  <h5 className="font-medium text-ink">
                    System preference
                  </h5>
                  <p className="text-xs text-ink-muted">
                    Follow your device's theme setting
                  </p>
                </div>
              </div>
              <button
                onClick={() =>
                  updateSettings({
                    reducedMotion: settings.reducedMotion,
                  })
                }
                className="relative h-6 w-12 rounded-full border border-base-border bg-base-raised"
              >
                <span
                  className={cn(
                    "absolute top-1 h-4 w-4 rounded-full transition-transform",
                    settings.reducedMotion
                      ? "translate-x-1 bg-signal-indigo"
                      : "translate-x-7 bg-signal-amber"
                  )}
                />
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-base-border p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-base-raised">
                  <Sparkles size={16} className="text-signal-amber" />
                </div>
                <div>
                  <h5 className="font-medium text-ink">
                    Animations
                  </h5>
                  <p className="text-xs text-ink-muted">
                    Enable smooth transitions and micro-interactions
                  </p>
                </div>
              </div>
              <button
                onClick={() =>
                  updateSettings({
                    animationsEnabled: !settings.animationsEnabled,
                  })
                }
                className="relative h-6 w-12 rounded-full border border-base-border bg-base-raised"
              >
                <span
                  className={cn(
                    "absolute top-1 h-4 w-4 rounded-full transition-transform",
                    !settings.animationsEnabled
                      ? "translate-x-1 bg-ink-faint"
                      : "translate-x-7 bg-emerald"
                  )}
                />
              </button>
            </div>
          </>
        );

      case "notifications":
        return (
          <>
            {Object.entries(settings.notifications).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between rounded-xl border border-base-border p-4"
              >
                <div className="flex items-center gap-3">
                  <Bell size={16} className="text-signal-indigo" />
                  <div>
                    <h5 className="font-medium text-ink">
                      {key.charAt(0).toUpperCase() + key.slice(1)}{" "}
                      notifications
                    </h5>
                    <p className="text-xs text-ink-muted">
                      Receive {key} notifications
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    updateSettings({
                      notifications: {
                        ...settings.notifications,
                        [key]: !value,
                      },
                    })
                  }
                  className="relative h-6 w-12 rounded-full border border-base-border bg-base-raised"
                >
                  <span
                    className={cn(
                      "absolute top-1 h-4 w-4 rounded-full transition-transform",
                      !value
                        ? "translate-x-1 bg-ink-faint"
                        : "translate-x-7 bg-emerald"
                    )}
                  />
                </button>
              </div>
            ))}
          </>
        );

      case "privacy":
        return (
          <>
            <div className="flex items-center justify-between rounded-xl border border-base-border p-4">
              <div className="flex items-center gap-3">
                <Globe size={16} className="text-signal-indigo" />
                <div>
                  <h5 className="font-medium text-ink">Public profile</h5>
                  <p className="text-xs text-ink-muted">
                    Allow your profile to appear in search results
                  </p>
                </div>
              </div>
              <button className="relative h-6 w-12 rounded-full border border-base-border bg-base-raised">
                <span className="absolute top-1 h-4 w-4 rounded-full bg-emerald transition-transform translate-x-7" />
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-base-border p-4">
              <div className="flex items-center gap-3">
                <Download size={16} className="text-signal-indigo" />
                <div>
                  <h5 className="font-medium text-ink">Data export</h5>
                  <p className="text-xs text-ink-muted">
                    Download your portfolio data as JSON or CSV
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="btn-secondary">JSON</button>
                <button className="btn-secondary">CSV</button>
              </div>
            </div>
          </>
        );

      case "preferences":
        return (
          <>
            <div className="flex items-center justify-between rounded-xl border border-base-border p-4">
              <div className="flex items-center gap-3">
                <Smartphone size={16} className="text-signal-indigo" />
                <div>
                  <h5 className="font-medium text-ink">
                    Mobile-responsive layout
                  </h5>
                  <p className="text-xs text-ink-muted">
                    Optimize for mobile and tablet screens
                  </p>
                </div>
              </div>
              <button className="relative h-6 w-12 rounded-full border border-base-border bg-base-raised">
                <span className="absolute top-1 h-4 w-4 rounded-full bg-emerald transition-transform translate-x-7" />
              </button>
            </div>

            <div>
              <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-ink-faint">
                Dashboard layout
              </label>
              <select
                value={settings.dashboard.layout}
                onChange={(e) =>
                  updateSettings({
                    dashboard: {
                      ...settings.dashboard,
                      layout: e.target.value,
                    },
                  })
                }
                className="w-full rounded-lg border border-base-border bg-base-raised/60 px-4 py-2.5 text-sm text-ink focus:border-signal-amber/60 focus:outline-none"
              >
                <option value="default">Default (Analytics)</option>
                <option value="compact">Compact</option>
                <option value="detailed">Detailed</option>
              </select>
            </div>
          </>
        );

      case "shortcuts":
        return (
          <>
            <h4 className="font-display text-sm font-semibold text-ink">
              Available Keyboard Shortcuts
            </h4>
            <div className="space-y-3">
              {shortcuts.map((sc) => {
                const Icon = sc.icon;
                return (
                  <div
                    key={sc.id}
                    className="flex items-center justify-between rounded-xl border border-base-border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={14} className="text-signal-indigo" />
                      <span className="text-sm text-ink">{sc.label}</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {sc.keys.map((key) => (
                        <kbd
                          key={key}
                          className="rounded bg-base-border/30 px-1.5 py-0.5 font-mono text-xs text-ink-muted"
                        >
                          {key}
                        </kbd>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        );
      default:
        return null;
    }
  }
}
