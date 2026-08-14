import type { LucideIcon } from "lucide-react";
import {
  Mail,
  FileCode2,
  DatabaseZap,
  Server,
  CreditCard,
  Sparkles,
  ShieldCheck,
  Link2,
  Bot,
  Terminal,
  Github,
} from "lucide-react";

export const responsibilities: string[] = [
  "Developed and maintained RESTful APIs using Node.js and TypeScript.",
  "Designed and implemented backend business logic for production applications.",
  "Worked with PostgreSQL and TypeORM for database operations and query optimization.",
  "Implemented authentication and authorization using JWT and role-based access control.",
  "Integrated third-party APIs and external services.",
  "Implemented Stripe and PayPal payment workflows.",
  "Developed webhook-based payment status processing.",
  "Worked with Hyperledger Fabric for blockchain-based traceability systems.",
  "Developed QR-based traceability and verification APIs.",
  "Implemented email and notification services.",
  "Integrated OpenAI APIs to build AI-powered features.",
  "Used Docker for backend development and service management.",
  "Debugged API, database, payment, deployment, and integration issues.",
  "Created and maintained API documentation using Swagger.",
];

export interface MiniCard {
  title: string;
  icon: LucideIcon;
  items: string[];
}

export const additionalExperience: MiniCard[] = [
  {
    title: "Notification System",
    icon: Mail,
    items: [
      "Nodemailer",
      "EJS email templates",
      "SMS integration",
      "Notification scheduling",
      "Cron jobs",
    ],
  },
  {
    title: "API & Documentation",
    icon: FileCode2,
    items: [
      "REST APIs",
      "Swagger",
      "Postman",
      "Request validation",
      "Error handling",
      "API debugging",
    ],
  },
  {
    title: "Database",
    icon: DatabaseZap,
    items: [
      "PostgreSQL",
      "TypeORM QueryBuilder",
      "JSONB",
      "Complex filtering",
      "Query optimization",
      "Relational data management",
    ],
  },
];

export interface AITool {
  name: string;
  icon: LucideIcon;
  items: string[];
}

export const aiTools: AITool[] = [
  {
    name: "ChatGPT",
    icon: Bot,
    items: [
      "Code debugging",
      "Architecture discussions",
      "API development assistance",
      "Technical problem solving",
      "Documentation",
      "Learning new technologies",
    ],
  },
  {
    name: "Cursor",
    icon: Terminal,
    items: [
      "AI-assisted coding",
      "Codebase navigation",
      "Refactoring",
      "Debugging",
      "Development productivity",
    ],
  },
  {
    name: "GitHub Copilot",
    icon: Github,
    items: [
      "Code completion",
      "Boilerplate generation",
      "Refactoring assistance",
      "Development productivity",
    ],
  },
];

export interface Capability {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const capabilities: Capability[] = [
  {
    title: "Backend APIs",
    description:
      "Design and develop scalable REST APIs using Node.js and TypeScript.",
    icon: Server,
  },
  {
    title: "Payment Systems",
    description:
      "Integrate payment gateways such as Stripe and PayPal with secure webhook processing.",
    icon: CreditCard,
  },
  {
    title: "AI Applications",
    description:
      "Build AI-powered applications and productivity tools using OpenAI APIs.",
    icon: Sparkles,
  },
  {
    title: "Database Systems",
    description:
      "Design and optimize PostgreSQL databases and TypeORM-based data access layers.",
    icon: DatabaseZap,
  },
  {
    title: "Authentication Systems",
    description:
      "Implement JWT authentication, role-based authorization, and secure user management.",
    icon: ShieldCheck,
  },
  {
    title: "Blockchain Applications",
    description:
      "Develop blockchain-integrated applications using Hyperledger Fabric.",
    icon: Link2,
  },
];

export const processSteps: string[] = [
  "Understand",
  "Design",
  "Develop",
  "Test",
  "Debug",
  "Optimize",
];

export const statCards: { value: string; label: string }[] = [
  { value: "2+ Years", label: "Experience" },
  { value: "4+", label: "Featured Projects" },
  { value: "Multiple", label: "API Integrations" },
  { value: "AI + Blockchain", label: "Experience" },
];
