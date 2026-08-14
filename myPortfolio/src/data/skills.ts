import type { LucideIcon } from "lucide-react";
import {
  Server,
  Database,
  CreditCard,
  Link2,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      "Node.js",
      "TypeScript",
      "Express.js",
      "REST API Development",
      "Routing Controllers",
      "API Architecture",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "TypeORM", "SQL", "JSON / JSONB"],
  },
  {
    title: "Payment Integrations",
    icon: CreditCard,
    skills: [
      "Stripe",
      "PayPal",
      "Checkout APIs",
      "Subscription APIs",
      "Payment Capture",
      "Webhooks",
    ],
  },
  {
    title: "Blockchain",
    icon: Link2,
    skills: [
      "Hyperledger Fabric",
      "Chaincode Integration",
      "Blockchain Transactions",
      "Supply Chain Traceability",
    ],
  },
  {
    title: "Authentication & Security",
    icon: ShieldCheck,
    skills: [
      "JWT",
      "Role-Based Authorization",
      "Password Encryption",
      "Access & Refresh Tokens",
      "AES-256-GCM Encryption",
      "API Security",
    ],
  },
  {
    title: "AI & OpenAI",
    icon: Sparkles,
    skills: [
      "OpenAI API",
      "AI Summarization",
      "Flashcard Generation",
      "Question Generation",
      "Content Generation",
      "Document Processing",
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    skills: ["Git", "GitHub", "Docker", "Swagger", "Postman", "npm", "Linux"],
  },
];
