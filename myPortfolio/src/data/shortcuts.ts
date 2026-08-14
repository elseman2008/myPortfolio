import type { LucideIcon } from "lucide-react";
import {
  Home,
  User,
  Code,
  Briefcase,
  FolderOpen,
  BarChart3,
  Bot,
  Search,
  Bell,
  Moon,
  Settings,
  Send,
} from "lucide-react";

export interface Shortcut {
  id: string;
  label: string;
  description?: string;
  keys: string[];
  icon: LucideIcon;
  section?: string;
}

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: LucideIcon;
  section: string;
  action: () => void;
  keywords?: string[];
}

export const shortcuts: Shortcut[] = [
  {
    id: "command-palette",
    label: "Open Command Palette",
    keys: ["Cmd", "K"],
    icon: Search,
    section: "Navigation",
  },
  {
    id: "search",
    label: "Focus Search",
    keys: ["Cmd", "S"],
    icon: Search,
    section: "Navigation",
  },
  {
    id: "assistant",
    label: "Toggle AI Assistant",
    keys: ["Cmd", "shift", "J"],
    icon: Bot,
    section: "Tools",
  },
  {
    id: "notifications",
    label: "Toggle Notifications",
    keys: ["Cmd", "shift", "N"],
    icon: Bell,
    section: "Tools",
  },
  {
    id: "theme",
    label: "Toggle Theme",
    keys: ["Cmd", "shift", "T"],
    icon: Moon,
    section: "Appearance",
  },
  {
    id: "settings",
    label: "Open Settings",
    keys: ["Cmd", ",",],
    icon: Settings,
    section: "Navigation",
  },
  {
    id: "home",
    label: "Go to Home",
    keys: ["G", "H"],
    icon: Home,
    section: "Navigation",
  },
  {
    id: "projects",
    label: "Go to Projects",
    keys: ["G", "P"],
    icon: FolderOpen,
    section: "Navigation",
  },
  {
    id: "contact",
    label: "Go to Contact",
    keys: ["G", "C"],
    icon: Send,
    section: "Navigation",
  },
];

export const navCommands: CommandItem[] = [
  {
    id: "home",
    label: "Home",
    description: "Go to home section",
    icon: Home,
    section: "Navigation",
    action: () => {},
  },
  {
    id: "about",
    label: "About",
    description: "View about section",
    icon: User,
    section: "Navigation",
    action: () => {},
  },
  {
    id: "skills",
    label: "Skills",
    description: "Browse technical skills",
    icon: Code,
    section: "Navigation",
    action: () => {},
  },
  {
    id: "experience",
    label: "Experience",
    description: "Professional background",
    icon: Briefcase,
    section: "Navigation",
    action: () => {},
  },
  {
    id: "projects",
    label: "Projects",
    description: "View portfolio projects",
    icon: FolderOpen,
    section: "Navigation",
    action: () => {},
  },
  {
    id: "dashboard",
    label: "Dashboard",
    description: "View analytics dashboard",
    icon: BarChart3,
    section: "Analytics",
    action: () => {},
  },
  {
    id: "assistant",
    label: "AI Assistant",
    description: "Open AI assistant panel",
    icon: Bot,
    section: "Tools",
    action: () => {},
  },
  {
    id: "search",
    label: "Search",
    description: "Search across portfolio",
    icon: Search,
    section: "Tools",
    action: () => {},
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "View notification center",
    icon: Bell,
    section: "Tools",
    action: () => {},
  },
  {
    id: "settings",
    label: "Settings",
    description: "Open settings",
    icon: Settings,
    section: "Navigation",
    action: () => {},
  },
];
