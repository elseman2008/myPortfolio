import { ThemeProvider } from "./contexts/ThemeContext";
import { ToastProvider } from "./contexts/ToastContext";
import { SettingsProvider } from "./contexts/SettingsContext";
import { UIProvider } from "./contexts/UIContext";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import AISection from "./components/AISection";
import Capabilities from "./components/Capabilities";
import Contact from "./components/Contact";
import { Dashboard } from "./components/dashboard/Dashboard";
import { AIAssistant, AIAssistantButton } from "./components/features/AIAssistant";
import { CommandPalette } from "./components/features/CommandPalette";
import { AdvancedSearch } from "./components/features/AdvancedSearch";
import { NotificationsPanel } from "./components/features/Notifications";
import { SettingsPanel } from "./components/features/Settings";
import { KeyboardShortcutsModal } from "./components/features/KeyboardShortcuts";
import { Onboarding } from "./components/layout/Onboarding";
import { ToastManager } from "./components/ui/ToastManager";

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <SettingsProvider>
          <UIProvider>
            <div className="relative min-h-screen overflow-x-hidden transition-theme">
              <Navbar />
              <main>
                <Hero />
                <About />
                <Skills />
                <Experience />
                <Dashboard />
                <Projects />
                <AISection />
                <Capabilities />
                <Contact />
              </main>
              <Footer />

              {/* Floating action button for AI Assistant */}
              <AIAssistantButton />

              {/* Global panels */}
              <CommandPalette />
              <AIAssistant />
              <AdvancedSearch />
              <NotificationsPanel />
              <SettingsPanel />
              <KeyboardShortcutsModal />
              <Onboarding />

              {/* Toast notifications */}
              <ToastManager />
            </div>
          </UIProvider>
        </SettingsProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
