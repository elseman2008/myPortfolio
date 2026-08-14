import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useUI } from "../../contexts/UIContext";

const steps = [
  {
    id: "welcome",
    title: "Welcome to the Dashboard",
    description:
      "This portfolio has been upgraded with advanced tools, analytics, and an AI assistant.",
  },
  {
    id: "navigate",
    title: "Navigation & Command Palette",
    description:
      "Use the navbar to navigate sections. Press Cmd+K for the command palette to search and navigate instantly.",
  },
  {
    id: "features",
    title: "AI Assistant & Notifications",
    description:
      "Click the AI assistant button at the bottom-right to chat. Check notifications for updates.",
  },
  {
    id: "dashboard",
    title: "Analytics Dashboard",
    description:
      "Scroll down to view the analytics dashboard with interactive charts and skill metrics.",
  },
  {
    id: "settings",
    title: "Settings",
    description:
      "Press Cmd+, to open settings. Customize theme, notifications, keyboard shortcuts, and more.",
  },
];

export function Onboarding() {
  const { isOnboardingOpen, closeOnboarding, openOnboarding } = useUI();
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useLocalStorage(
    "onboarding-completed",
    false
  );

  // Auto-show onboarding for first-time visitors
  useEffect(() => {
    const handler = () => {
      if (!completed) {
        openOnboarding();
      }
    };
    window.addEventListener("showOnboarding", handler);
    return () => window.removeEventListener("showOnboarding", handler);
  }, [completed, openOnboarding]);

  useEffect(() => {
    if (isOnboardingOpen && !completed) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      if (!completed) document.body.style.overflow = "";
    };
  }, [isOnboardingOpen, completed]);

  const handleComplete = () => {
    setCompleted(true);
    closeOnboarding();
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    handleComplete();
  };

  if (!isOnboardingOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-base/90 backdrop-blur-sm"
      >
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="w-full max-w-lg rounded-2xl border border-base-border bg-base-surface/95 p-8 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className="flex-1"
                >
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === currentStep
                        ? "bg-gradient-amber w-full"
                        : i < currentStep
                          ? "bg-emerald w-full"
                          : "bg-base-raised w-full"
                    }`}
                  />
                </div>
              ))}
            </div>
            <span className="font-mono text-xs text-ink-faint">
              {currentStep + 1} / {steps.length}
            </span>
          </div>

          <div className="mt-8">
            <h3 className="font-display text-2xl font-semibold text-ink">
              {steps[currentStep].title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {steps[currentStep].description}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className="btn-secondary"
            >
              Back
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSkip}
                className="font-mono text-xs text-ink-muted transition-colors hover:text-signal-amber"
              >
                Skip all
              </button>
              <button onClick={handleNext} className="btn-primary">
                {currentStep === steps.length - 1 ? "Finish" : "Next"}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
