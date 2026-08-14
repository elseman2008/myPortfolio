// ─────────────────────────────────────────────────────────────
// Analytics data — derived from existing projects & skills
// ─────────────────────────────────────────────────────────────
import type { LucideIcon } from "lucide-react";
import {
  Server,
  Database,
  CreditCard,
  Link2,
  ShieldCheck,
  Sparkles,
  Globe,
  Cloud,
  Package,
} from "lucide-react";

export interface SkillStat {
  name: string;
  value: number;
  color: "amber" | "indigo" | "emerald" | "ruby";
  icon?: LucideIcon;
}

export interface ProjectStat {
  title: string;
  description: string;
  value: number;
  change: string;
  icon: LucideIcon;
  gradient: string;
  color: "amber" | "indigo" | "emerald" | "ruby";
}

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  date: string;
  status: "completed" | "in-progress" | "planned";
  icon: LucideIcon;
}

// Skill proficiency derived from project usage
export const skillStats: SkillStat[] = [
  { name: "Node.js", value: 92, color: "amber", icon: Server },
  { name: "TypeScript", value: 88, color: "indigo", icon: Server },
  { name: "PostgreSQL", value: 85, color: "amber", icon: Database },
  { name: "TypeORM", value: 80, color: "indigo", icon: Database },
  { name: "Stripe", value: 78, color: "emerald", icon: CreditCard },
  { name: "PayPal", value: 75, color: "ruby", icon: CreditCard },
  { name: "Hyperledger Fabric", value: 70, color: "amber", icon: Link2 },
  { name: "JWT / Auth", value: 84, color: "indigo", icon: ShieldCheck },
  { name: "OpenAI API", value: 76, color: "emerald", icon: Sparkles },
  { name: "Docker", value: 72, color: "ruby", icon: Package },
  { name: "REST APIs", value: 95, color: "amber", icon: Globe },
  { name: "Webhooks", value: 82, color: "indigo", icon: Package },
];

// Project metrics overview
export const projectStats: ProjectStat[] = [
  {
    title: "Projects Built",
    description: "End-to-end applications",
    value: 4,
    change: "+3 this year",
    icon: Package,
    gradient: "from-amber to-amberDim",
    color: "amber",
  },
  {
    title: "API Endpoints",
    description: "Designed & deployed",
    value: 42,
    change: "Active",
    icon: Globe,
    gradient: "from-indigo to-indigoDim",
    color: "indigo",
  },
  {
    title: "Payment Flows",
    description: "Stripe & PayPal integrated",
    value: 12,
    change: "Production",
    icon: CreditCard,
    gradient: "from-emerald to-teal-600",
    color: "emerald",
  },
  {
    title: "AI Tools Built",
    description: "OpenAI-powered features",
    value: 6,
    change: "Published",
    icon: Sparkles,
    gradient: "from-purple-500 to-indigo",
    color: "amber",
  },
  {
    title: "Blockchain Tx",
    description: "Fabric transactions handled",
    value: 28,
    change: "Audited",
    icon: Link2,
    gradient: "from-amber to-orange-600",
    color: "ruby",
  },
  {
    title: "Docker Services",
    description: "Containerized deployments",
    value: 8,
    change: "Running",
    icon: Cloud,
    gradient: "from-cyan-500 to-indigo",
    color: "indigo",
  },
];

// Tech stack breakdown for pie/bar chart
export const techStackData = [
  { name: "TypeScript", value: 95, color: "#6E7BFF" },
  { name: "Node.js", value: 90, color: "#F0A93A" },
  { name: "PostgreSQL", value: 85, color: "#10B981" },
  { name: "Stripe", value: 65, color: "#000000" },
  { name: "OpenAI", value: 70, color: "#8B5CF6" },
  { name: "Docker", value: 75, color: "#06B7DE" },
  { name: "Hyperledger", value: 55, color: "#4A52B0" },
];

// Activity timeline
export const timelineItems: TimelineItem[] = [
  {
    id: "1",
    title: "FoodTraze Platform",
    description:
      "Completed blockchain traceability module with QR graph scanning and geo-tag verification.",
    date: "2025-03",
    status: "completed",
    icon: Link2,
  },
  {
    id: "2",
    title: "Payment Integration Suite",
    description:
      "Deployed Stripe & PayPal subscription workflows with webhook reconciliation.",
    date: "2025-01",
    status: "completed",
    icon: CreditCard,
  },
  {
    id: "3",
    title: "AI Tools Platform",
    description:
      "Launched 6 OpenAI-powered tools: summarizer, flashcard generator, question generator.",
    date: "2024-11",
    status: "completed",
    icon: Sparkles,
  },
  {
    id: "4",
    title: "Auth System",
    description:
      "Built JWT + RBAC authentication system with refresh token rotation.",
    date: "2024-09",
    status: "completed",
    icon: ShieldCheck,
  },
  {
    id: "5",
    title: "DevOps Containerization",
    description: "Containerized all backend services and set up monitoring pipeline.",
    date: "2025-05",
    status: "in-progress",
    icon: Cloud,
  },
];
