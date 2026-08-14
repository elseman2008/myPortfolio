/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import { useHotkeys } from "../hooks/useKeyPress";

interface UIState {
  isCommandPaletteOpen: boolean;
  isAIAssistantOpen: boolean;
  isSearchOpen: boolean;
  isNotificationsOpen: boolean;
  isSettingsOpen: boolean;
  isKeyboardShortcutsOpen: boolean;
  isOnboardingOpen: boolean;
}

interface UIContextValue extends UIState {
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleCommandPalette: () => void;
  openAIAssistant: () => void;
  closeAIAssistant: () => void;
  toggleAIAssistant: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  openNotifications: () => void;
  closeNotifications: () => void;
  toggleNotifications: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  toggleSettings: () => void;
  openKeyboardShortcuts: () => void;
  closeKeyboardShortcuts: () => void;
  toggleKeyboardShortcuts: () => void;
  openOnboarding: () => void;
  closeOnboarding: () => void;
  closeAllPanels: () => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UIState>({
    isCommandPaletteOpen: false,
    isAIAssistantOpen: false,
    isSearchOpen: false,
    isNotificationsOpen: false,
    isSettingsOpen: false,
    isKeyboardShortcutsOpen: false,
    isOnboardingOpen: false,
  });

  const closeAllPanels = useCallback(() => {
    setState({
      isCommandPaletteOpen: false,
      isAIAssistantOpen: false,
      isSearchOpen: false,
      isNotificationsOpen: false,
      isSettingsOpen: false,
      isKeyboardShortcutsOpen: false,
      isOnboardingOpen: false,
    });
  }, []);

  const openCommandPalette = useCallback(() => {
    closeAllPanels();
    setState((s) => ({ ...s, isCommandPaletteOpen: true }));
  }, [closeAllPanels]);
  const closeCommandPalette = useCallback(() =>
    setState((s) => ({ ...s, isCommandPaletteOpen: false }))
  , []);
  const toggleCommandPalette = useCallback(() =>
    setState((s) => ({ ...s, isCommandPaletteOpen: !s.isCommandPaletteOpen }))
  , []);

  const openAIAssistant = useCallback(() =>
    setState((s) => ({ ...s, isAIAssistantOpen: true }))
  , []);
  const closeAIAssistant = useCallback(() =>
    setState((s) => ({ ...s, isAIAssistantOpen: false }))
  , []);
  const toggleAIAssistant = useCallback(() =>
    setState((s) => ({ ...s, isAIAssistantOpen: !s.isAIAssistantOpen }))
  , []);

  const openSearch = useCallback(() => {
    closeAllPanels();
    setState((s) => ({ ...s, isSearchOpen: true }));
  }, [closeAllPanels]);
  const closeSearch = useCallback(() =>
    setState((s) => ({ ...s, isSearchOpen: false }))
  , []);
  const toggleSearch = useCallback(() =>
    setState((s) => ({ ...s, isSearchOpen: !s.isSearchOpen }))
  , []);

  const openNotifications = useCallback(() =>
    setState((s) => ({ ...s, isNotificationsOpen: true }))
  , []);
  const closeNotifications = useCallback(() =>
    setState((s) => ({ ...s, isNotificationsOpen: false }))
  , []);
  const toggleNotifications = useCallback(() =>
    setState((s) => ({
      ...s,
      isNotificationsOpen: !s.isNotificationsOpen,
    }))
  , []);

  const openSettings = useCallback(() => {
    closeAllPanels();
    setState((s) => ({ ...s, isSettingsOpen: true }));
  }, [closeAllPanels]);
  const closeSettings = useCallback(() =>
    setState((s) => ({ ...s, isSettingsOpen: false }))
  , []);
  const toggleSettings = useCallback(() =>
    setState((s) => ({ ...s, isSettingsOpen: !s.isSettingsOpen }))
  , []);

  const openKeyboardShortcuts = useCallback(() => {
    closeAllPanels();
    setState((s) => ({ ...s, isKeyboardShortcutsOpen: true }));
  }, [closeAllPanels]);
  const closeKeyboardShortcuts = useCallback(() =>
    setState((s) => ({ ...s, isKeyboardShortcutsOpen: false }))
  , []);
  const toggleKeyboardShortcuts = useCallback(() =>
    setState((s) => ({
      ...s,
      isKeyboardShortcutsOpen: !s.isKeyboardShortcutsOpen,
    }))
  , []);

  const openOnboarding = useCallback(() =>
    setState((s) => ({ ...s, isOnboardingOpen: true }))
  , []);
  const closeOnboarding = useCallback(() =>
    setState((s) => ({ ...s, isOnboardingOpen: false }))
  , []);

  // Global keyboard shortcuts
  const hasOpenPanel = Object.entries(state).some(
    ([key, value]) =>
      key.startsWith("is") && key !== "isOnboardingOpen" && value === true
  );

  useHotkeys([
    {
      keys: ["Cmd", "k"],
      callback: openCommandPalette,
      description: "Open command palette",
    },
    {
      keys: ["Cmd", "shift", "J"],
      callback: toggleAIAssistant,
      description: "Toggle AI assistant",
    },
    {
      keys: ["Cmd", "shift", "N"],
      callback: toggleNotifications,
      description: "Toggle notifications",
    },
    {
      keys: ["Cmd", ","],
      callback: openSettings,
      description: "Open settings",
    },
    {
      keys: ["Escape"],
      callback: () => {
        if (state.isCommandPaletteOpen) closeCommandPalette();
        else if (state.isSearchOpen) closeSearch();
        else if (state.isSettingsOpen) closeSettings();
        else if (state.isKeyboardShortcutsOpen) closeKeyboardShortcuts();
        else if (state.isOnboardingOpen) closeOnboarding();
      },
      description: "Close active panel",
    },
    {
      keys: ["/"],
      callback: (e) => {
        if (
          !e ||
          e.target instanceof HTMLElement &&
          (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")
        )
          return;
        openCommandPalette();
      },
      description: "Quick open command palette",
    },
  ]);

  // Close all panels on route change / when clicking outside overlay
  useEffect(() => {
    if (hasOpenPanel) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [hasOpenPanel]);

  return (
    <UIContext.Provider
      value={{
        ...state,
        openCommandPalette,
        closeCommandPalette,
        toggleCommandPalette,
        openAIAssistant,
        closeAIAssistant,
        toggleAIAssistant,
        openSearch,
        closeSearch,
        toggleSearch,
        openNotifications,
        closeNotifications,
        toggleNotifications,
        openSettings,
        closeSettings,
        toggleSettings,
        openKeyboardShortcuts,
        closeKeyboardShortcuts,
        toggleKeyboardShortcuts,
        openOnboarding,
        closeOnboarding,
        closeAllPanels,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
};
