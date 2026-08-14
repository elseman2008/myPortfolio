import {
  Github,
  BarChart3,
  Sparkles,
  FileText,
  Settings,
  Download,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NotificationType =
  | "project"
  | "update"
  | "ai"
  | "payment"
  | "system"
  | "social";

export interface Notification {
  id: string;
  title: string;
  description: string;
  type: NotificationType;
  time: string;
  read: boolean;
  icon: LucideIcon;
  action?: string;
  href?: string;
}

export const notifications: Notification[] = [
  {
    id: "1",
    title: "FoodTraze Platform",
    description:
      "The blockchain traceability platform is now live with production-grade geo-tag verification.",
    type: "project",
    time: "2 hours ago",
    read: false,
    icon: Github,
    action: "View project",
    href: "#projects",
  },
  {
    id: "2",
    title: "AI Tools Suite Updated",
    description:
      "Added new flashcard generation feature with improved prompt engineering.",
    type: "update",
    time: "1 day ago",
    read: false,
    icon: Sparkles,
    action: "See details",
    href: "#projects",
  },
  {
    id: "3",
    title: "Payment Integration v2",
    description:
      "Implemented subscription management with Stripe and PayPal webhooks.",
    type: "payment",
    time: "3 days ago",
    read: true,
    icon: BarChart3,
    action: "View metrics",
    href: "#dashboard",
  },
  {
    id: "4",
    title: "Backend Blog Post",
    description:
      "Published a new article on JWT authentication best practices.",
    type: "ai",
    time: "1 week ago",
    read: true,
    icon: FileText,
    action: "Read article",
  },
  {
    id: "5",
    title: "Profile Updated",
    description:
      "Your portfolio has been updated with new project showcases.",
    type: "system",
    time: "2 weeks ago",
    read: true,
    icon: Settings,
    action: "Review changes",
  },
  {
    id: "6",
    title: "Resume Download",
    description:
      "Your resume has been downloaded 42 times this month.",
    type: "social",
    time: "2 weeks ago",
    read: true,
    icon: Download,
    action: "View resume",
    href: "/resume.pdf",
  },
];

export interface StatMetrics {
  profileViews: number;
  resumeDownloads: number;
  projectClicks: number;
  contactFormSubmissions: number;
}

export const statMetrics: StatMetrics = {
  profileViews: 1248,
  resumeDownloads: 87,
  projectClicks: 312,
  contactFormSubmissions: 24,
};
