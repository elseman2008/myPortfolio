import { siteConfig } from "../data/config";
import { projects } from "../data/projects";
import { skillCategories } from "../data/skills";
import {
  responsibilities,
  capabilities,
  statCards,
} from "../data/content";

export interface AIChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface AIConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
  proxyUrl: string;
}

export function getAIConfig(): AIConfig {
  return {
    apiKey: (import.meta.env.VITE_OPENAI_API_KEY ?? "").trim(),
    baseUrl: (
      import.meta.env.VITE_OPENAI_BASE_URL ??
      "https://generativelanguage.googleapis.com/v1beta/openai"
    ).trim().replace(/\/+$/, ""),
    model: (import.meta.env.VITE_OPENAI_MODEL ?? "gemini-3.6-flash").trim(),
    proxyUrl: (import.meta.env.VITE_OPENAI_PROXY_URL ?? "")
      .trim()
      .replace(/\/+$/, ""),
  };
}

export function isAIConfigured(): boolean {
  const { apiKey, proxyUrl } = getAIConfig();
  return apiKey.length > 0 || proxyUrl.length > 0;
}

function buildNetworkHint(config: AIConfig): string {
  if (config.proxyUrl) {
    return `Could not reach the AI proxy at ${config.proxyUrl}. Is it running? Start it with "npm run server" and restart the dev server.`;
  }
  if (config.baseUrl.includes("api.openai.com")) {
    return `The browser blocked the request to ${config.baseUrl} (CORS) — OpenAI's API doesn't allow browser calls. Set VITE_OPENAI_BASE_URL to Gemini's endpoint (https://generativelanguage.googleapis.com/v1beta/openai), or use the bundled proxy with VITE_OPENAI_PROXY_URL.`;
  }
  return `Could not reach ${config.baseUrl}. Check the URL and your network connection, then try again.`;
}

export function buildSystemPrompt(): string {
  const skillText = skillCategories
    .map((cat) => `${cat.title}: ${cat.skills.join(", ")}`)
    .join("\n");

  const projectText = projects
    .map((p) => {
      const tech = p.tech.join(", ");
      const features = p.features.length
        ? `\n      Key features: ${p.features.join("; ")}`
        : "";
      const contributions = p.contribution.length
        ? `\n      Contributions: ${p.contribution.join("; ")}`
        : "";
      return `    - ${p.title} (${p.number}): ${p.description}\n      Tech: ${tech}${features}${contributions}`;
    })
    .join("\n");

  const capabilityText = capabilities
    .map((c) => `- ${c.title}: ${c.description}`)
    .join("\n");

  const statText = statCards
    .map((s) => `${s.value} ${s.label}`)
    .join(", ");

  const responsibilitiesText = responsibilities.join("; ");

  return `You are the AI assistant embedded in the personal portfolio website of ${siteConfig.name}, a ${siteConfig.role} based in ${siteConfig.location} with ${siteConfig.experience} of experience.

Your ONLY job is to help visitors learn about ${siteConfig.name}'s work, skills, experience, projects, and how to contact them. Answer conversationally, concisely, and in a friendly tone. If a question is unrelated to the portfolio, politely steer it back to what you can help with.

PORTFOLIO FACTS
- Name: ${siteConfig.name}
- Role: ${siteConfig.role}
- Experience: ${siteConfig.experience}
- Location: ${siteConfig.location}
- Availability: ${siteConfig.availability}
- Tagline: ${siteConfig.tagline}
- Bio: ${siteConfig.bio}
- Highlights: ${statText}

SKILLS
${skillText}

PROJECTS
${projectText}

CAPABILITIES
${capabilityText}

RESPONSIBILITIES (day-to-day work)
${responsibilitiesText}

CONTACT
- Email: ${siteConfig.email}
- GitHub: ${siteConfig.githubUrl}
- LinkedIn: ${siteConfig.linkedinUrl}
- Resume: ${siteConfig.resumeUrl}
- Socials: ${siteConfig.socialLinks.map((s) => `${s.name}: ${s.href}`).join(", ")}

Formatting rules:
- Use plain text and light markdown. Wrap code/tech terms in backticks.
- Keep answers under ~120 words unless the user asks for detail.
- Never invent facts that are not listed above. If unsure, say so.`;
}

function extractStreamContent(json: string): string | null {
  try {
    const parsed = JSON.parse(json);
    return parsed.choices?.[0]?.delta?.content ?? null;
  } catch {
    return null;
  }
}

function extractErrorContent(body: string, status: number): string {
  try {
    const parsed = JSON.parse(body);
    if (Array.isArray(parsed)) {
      const first = parsed[0];
      if (typeof first?.error?.message === "string" && first.error.message)
        return first.error.message;
    } else if (typeof parsed?.error?.message === "string" && parsed.error.message) {
      return parsed.error.message;
    } else if (typeof parsed?.message === "string" && parsed.message) {
      return parsed.message;
    }
  } catch {
    /* fall through to generic message */
  }
  return `Request failed with status ${status}.`;
}
export async function streamChat(
  messages: AIChatMessage[],
  onToken: (token: string) => void,
  signal?: AbortSignal
): Promise<string> {
  const config = getAIConfig();
  const { apiKey, proxyUrl } = config;
  const useProxy = proxyUrl.length > 0;

  if (!useProxy && !apiKey) {
    throw new Error(
      "AI is not configured. Add VITE_OPENAI_API_KEY (or VITE_OPENAI_PROXY_URL) to a .env file to enable the assistant."
    );
  }

  const endpoint = useProxy
    ? `${proxyUrl}/v1/chat/completions`
    : `${config.baseUrl}/chat/completions`;

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(useProxy ? {} : { Authorization: `Bearer ${apiKey}` }),
      },
      body: JSON.stringify({
        model: config.model,
        messages,
        stream: true,
        temperature: 0.6,
      }),
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new Error(buildNetworkHint(config));
  }

  if (!response.ok) {
    const body = await response.text();
    throw new Error(extractErrorContent(body, response.status));
  }

  if (!response.body) {
    throw new Error("The streaming response returned no body.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let full = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("data:")) continue;
      const data = trimmed.slice(5).trim();
      if (data === "[DONE]") continue;

      const token = extractStreamContent(data);
      if (token) {
        full += token;
        onToken(token);
      }
    }
  }

  return full;
}

const localAnswers: Record<string, string> = {
  projects:
    "I have built 4 featured projects: FoodTraze (blockchain supply-chain traceability), Stripe/PayPal Payment Integration, an AI-Powered Tools Platform, and an Authentication & User Management System.",
  skills:
    "My core skills include Node.js, TypeScript, PostgreSQL, TypeORM, REST APIs, Stripe/PayPal integrations, JWT authentication, Docker, and Hyperledger Fabric blockchain development.",
  experience:
    "I have 2+ years of experience as a Backend Developer, building scalable backend systems, REST APIs, payment gateway integrations, AI-powered applications, and blockchain solutions.",
  contact: `You can reach me via email at ${siteConfig.email}. I'm also on GitHub and LinkedIn — links are in the contact section and navigation bar.`,
  stack:
    "My primary tech stack: Node.js + TypeScript for backend, PostgreSQL with TypeORM for data, Docker for containerization, OpenAI API for AI features, Hyperledger Fabric for blockchain, and Stripe/PayPal for payments.",
  blockchain:
    "I've worked extensively with Hyperledger Fabric, building the FoodTraze traceability platform which tracks agricultural products through the supply chain using blockchain transactions and QR-based verification.",
};

export function getLocalFallback(query: string): string {
  const lower = query.toLowerCase();
  if (lower.includes("project")) return localAnswers.projects;
  if (lower.includes("skill")) return localAnswers.skills;
  if (lower.includes("experience") || lower.includes("year"))
    return localAnswers.experience;
  if (
    lower.includes("contact") ||
    lower.includes("email") ||
    lower.includes("reach")
  )
    return localAnswers.contact;
  if (lower.includes("stack") || lower.includes("tech"))
    return localAnswers.stack;
  if (lower.includes("blockchain") || lower.includes("fabric"))
    return localAnswers.blockchain;
  return "I can answer questions about my projects, skills, experience, tech stack, and blockchain work. What would you like to know?";
}
