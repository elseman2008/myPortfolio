export interface Project {
  number: string;
  title: string;
  description: string;
  tech: string[];
  features: string[];
  contribution: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  aiTools?: { title: string; description: string }[];
}

// TODO: replace githubUrl / liveUrl below with your real project links.
export const projects: Project[] = [
  {
    number: "01",
    title: "FoodTraze Traceability Platform",
    description:
      "A blockchain-powered agricultural traceability platform designed to track products throughout different stages of the supply chain.",
    tech: [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "TypeORM",
      "Hyperledger Fabric",
      "Docker",
    ],
    features: [
      "Crop lifecycle tracking",
      "Agricultural activity management",
      "Crop progress tracking",
      "Harvest and crop reports",
      "QR-based traceability",
      "QR graph scanning",
      "Geo-tag verification",
      "Dynamic event management",
      "Supply-chain traceability",
      "Hyperledger Fabric blockchain integration",
      "PostgreSQL database management",
      "REST API architecture",
    ],
    contribution: [
      "Developed backend REST APIs.",
      "Implemented database queries using PostgreSQL and TypeORM.",
      "Integrated blockchain transactions with Hyperledger Fabric.",
      "Developed crop and traceability workflows.",
      "Implemented QR-based tracking APIs.",
      "Worked on geo-location verification workflows.",
      "Debugged database and blockchain integration issues.",
      "Containerized backend services using Docker.",
    ],
    githubUrl: "https://github.com/your-github-username/foodtraze-platform", // TODO: replace
    liveUrl: undefined,
    featured: true,
  },
  {
    number: "02",
    title: "Stripe & PayPal Payment Integration",
    description:
      "A subscription-based payment system supporting multiple payment gateways.",
    tech: ["Node.js", "TypeScript", "Stripe", "PayPal", "REST APIs", "Webhooks"],
    features: [
      "Stripe Checkout",
      "Stripe Subscription Payments",
      "PayPal Order Creation",
      "PayPal Payment Capture",
      "Payment Cancellation",
      "Payment Status Management",
      "Stripe Webhooks",
      "PayPal Webhooks",
      "Sandbox Payment Testing",
      "Subscription Payment Workflows",
    ],
    contribution: [
      "Integrated Stripe payment APIs.",
      "Integrated PayPal Orders and Capture APIs.",
      "Implemented payment lifecycle handling.",
      "Developed webhook endpoints for payment events.",
      "Handled duplicate payment/capture scenarios.",
      "Implemented subscription-related payment workflows.",
      "Debugged payment API and webhook issues.",
      "Designed backend APIs to support multiple payment providers.",
    ],
    githubUrl: "https://github.com/your-github-username/payment-integration", // TODO: replace
  },
  {
    number: "03",
    title: "AI-Powered Tools Platform",
    description:
      "Built multiple AI-powered tools using OpenAI APIs to automate content processing and improve productivity.",
    tech: ["Node.js", "TypeScript", "OpenAI API", "REST APIs"],
    features: [],
    contribution: [
      "Integrated OpenAI APIs into backend services.",
      "Designed REST APIs for AI-powered features.",
      "Implemented text/document processing workflows.",
      "Built prompt-based AI functionality.",
      "Handled AI API requests and responses.",
      "Integrated AI output into application workflows.",
    ],
    githubUrl: "https://github.com/your-github-username/ai-tools-platform", // TODO: replace
    aiTools: [
      {
        title: "Document Summarizer",
        description:
          "Converts large documents and text into concise, structured summaries.",
      },
      {
        title: "Book Summarizer",
        description:
          "Processes book content and generates important concepts, summaries, and key points.",
      },
      {
        title: "Flashcard Generator",
        description:
          "Automatically creates study flashcards from learning material.",
      },
      {
        title: "Question Generator",
        description: "Generates questions from documents and learning content.",
      },
      {
        title: "Text Summarizer",
        description: "Extracts important information from large text inputs.",
      },
      {
        title: "Content Generator",
        description:
          "Generates structured content based on user-provided requirements.",
      },
    ],
  },
  {
    number: "04",
    title: "Authentication & User Management System",
    description: "A secure backend authentication and user-management system.",
    tech: ["Node.js", "TypeScript", "PostgreSQL", "TypeORM", "JWT"],
    features: [
      "User Registration",
      "Login",
      "JWT Authentication",
      "Role-Based Authorization",
      "Access Token Management",
      "Refresh Token Workflow",
      "Password Encryption",
      "Account Activation / Deactivation",
      "User Role Management",
      "Protected APIs",
    ],
    contribution: [
      "Developed authentication APIs.",
      "Implemented JWT-based authentication.",
      "Added role-based access control.",
      "Implemented secure password handling.",
      "Developed protected API middleware.",
      "Implemented user account status validation.",
      "Designed database operations using TypeORM.",
    ],
    githubUrl: "https://github.com/your-github-username/auth-user-management", // TODO: replace
  },
];
