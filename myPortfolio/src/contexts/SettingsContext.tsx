/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

export interface Settings {
  reducedMotion: boolean;
  animationsEnabled: boolean;
  notifications: {
    email: boolean;
    push: boolean;
    timeline: boolean;
    recommendations: boolean;
  };
  dashboard: {
    layout: string;
    showRecommendations: boolean;
    showActivityTimeline: boolean;
  };
  keyboardShortcuts: {
    enabled: boolean;
    vimMode: boolean;
  };
}

interface SettingsContextValue {
  settings: Settings;
  updateSettings: (settings: Partial<Settings>) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "portfolio-settings";

const defaultSettings: Settings = {
  reducedMotion: false,
  animationsEnabled: true,
  notifications: {
    email: true,
    push: true,
    timeline: true,
    recommendations: true,
  },
  dashboard: {
    layout: "default",
    showRecommendations: true,
    showActivityTimeline: true,
  },
  keyboardShortcuts: {
    enabled: true,
    vimMode: false,
  },
};

export function SettingsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSettings({ ...defaultSettings, ...parsed });
      } catch {
        // ignore parse errors
      }
    }
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setSettings((prev) => ({
        ...prev,
        reducedMotion: true,
        animationsEnabled: false,
      }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (partial: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev };
      for (const key in partial) {
        const prevVal = prev[key as keyof Settings];
        const newVal = partial[key as keyof Settings];
        if (
          typeof newVal === "object" &&
          newVal !== null &&
          !Array.isArray(newVal) &&
          typeof prevVal === "object" &&
          prevVal !== null
        ) {
          (next as Record<string, unknown>)[key] = { ...prevVal, ...newVal };
        } else {
          (next as Record<string, unknown>)[key] = newVal;
        }
      }
      return next;
    });
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx)
    throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
};
