import { useEffect } from "react";

export function useKeyPress(targetKey: string, action: () => void) {
  useEffect(() => {
    const downHandler = (event: KeyboardEvent) => {
      if (event.key === targetKey) {
        event.preventDefault();
        action();
      }
    };

    document.addEventListener("keydown", downHandler);
    return () => document.removeEventListener("keydown", downHandler);
  }, [targetKey, action]);
}

type HotkeyCallback = (e?: KeyboardEvent) => void;

interface HotkeyDef {
  keys: string[];
  callback: HotkeyCallback;
  description?: string;
}

export function useHotkeys(hotkeys: HotkeyDef[]) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const isInput =
        event.target instanceof HTMLElement &&
        (event.target.tagName === "INPUT" ||
          event.target.tagName === "TEXTAREA" ||
          event.target.isContentEditable);

      for (const { keys, callback } of hotkeys) {
        // Single-key shortcuts: don't trigger when typing
        if (keys.length === 1 && event.key === keys[0]) {
          if (isInput && keys[0] !== "Escape") return;
          event.preventDefault();
          callback(event);
          return;
        }
        // Two-key shortcuts with modifier (Cmd/Ctrl/Alt/Shift + key)
        if (keys.length === 2) {
          const [mod, key] = keys;
          const hasModifier =
            mod === "Ctrl"
              ? event.ctrlKey
              : mod === "Cmd"
                ? event.metaKey
                : mod === "Alt"
                  ? event.altKey
                  : event.shiftKey;
          if (hasModifier && event.key.toLowerCase() === key.toLowerCase()) {
            event.preventDefault();
            callback(event);
            return;
          }
        }
        // Three-key shortcuts (e.g., Cmd + Shift + K)
        if (keys.length === 3) {
          const [mod1, mod2, key] = keys;
          const hasMod1 =
            mod1 === "Ctrl"
              ? event.ctrlKey
              : mod1 === "Cmd"
                ? event.metaKey
                : mod1 === "Alt"
                  ? event.altKey
                  : event.shiftKey;
          const hasMod2 =
            mod2 === "Ctrl"
              ? event.ctrlKey
              : mod2 === "Cmd"
                ? event.metaKey
                : mod2 === "Alt"
                  ? event.altKey
                  : event.shiftKey;
          if (
            hasMod1 &&
            hasMod2 &&
            event.key.toLowerCase() === key.toLowerCase()
          ) {
            event.preventDefault();
            callback(event);
            return;
          }
        }
      }
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [hotkeys]);
}
