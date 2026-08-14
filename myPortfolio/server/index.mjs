// ─────────────────────────────────────────────────────────────
// AI ASSISTANT PROXY
// Tiny zero-dependency Node server that keeps your API key
// server-side. Use this only for providers that don't allow
// browser calls (e.g. api.openai.com). Gemini, Groq, and
// OpenRouter support CORS and can be called directly — in that
// case you don't need this server at all.
//
// Run:   npm run server        (or: node server/index.mjs)
// Then set VITE_OPENAI_PROXY_URL=http://localhost:3001 in .env
// and restart `npm run dev`.
//
// Env (read from process.env or the repo's .env file):
//   OPENAI_API_KEY        your API key (falls back to VITE_OPENAI_API_KEY)
//   OPENAI_BASE_URL       default Gemini OpenAI-compatible endpoint
//   OPENAI_MODEL          default gemini-3.6-flash
//   PORT                  default 3001
//   ALLOWED_ORIGIN        default *  (e.g. http://localhost:5173)
// ─────────────────────────────────────────────────────────────
import { createServer } from "node:http";
import { request as httpsRequest } from "node:https";
import { request as httpRequest } from "node:http";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

try {
  const envPath = join(dirname(fileURLToPath(import.meta.url)), "..", ".env");
  process.loadEnvFile?.(envPath);
} catch {
  /* no .env file — rely on process.env */
}

const PORT = Number(process.env.PORT || 3001);
const API_KEY =
  process.env.OPENAI_API_KEY || process.env.VITE_OPENAI_API_KEY || "";
const BASE_URL = (
  process.env.OPENAI_BASE_URL ||
  process.env.VITE_OPENAI_BASE_URL ||
  "https://generativelanguage.googleapis.com/v1beta/openai"
)
  .trim()
  .replace(/\/+$/, "");
const MODEL =
  process.env.OPENAI_MODEL ||
  process.env.VITE_OPENAI_MODEL ||
  "gemini-3.6-flash";
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "*";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

function sendJson(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json", ...CORS_HEADERS });
  res.end(JSON.stringify(obj));
}

const server = createServer((req, res) => {
  const url = req.url ?? "";

  if (req.method === "OPTIONS") {
    res.writeHead(204, CORS_HEADERS);
    res.end();
    return;
  }

  if (req.method === "GET" && url.startsWith("/health")) {
    sendJson(res, 200, {
      ok: true,
      configured: Boolean(API_KEY),
      baseUrl: BASE_URL,
      model: MODEL,
    });
    return;
  }

  if (req.method !== "POST" || !url.endsWith("/chat/completions")) {
    sendJson(res, 404, { error: { message: "Not found" } });
    return;
  }

  if (!API_KEY) {
    sendJson(res, 500, {
      error: {
        message:
          "OPENAI_API_KEY is not set. Add it to your .env file and restart the server.",
      },
    });
    return;
  }

  let rawBody = "";
  req.on("data", (chunk) => {
    rawBody += chunk;
    if (rawBody.length > 1_000_000) {
      rawBody = "";
      req.destroy();
    }
  });

  req.on("end", () => {
    let payload;
    try {
      const parsed = JSON.parse(rawBody || "{}");
      payload = { ...parsed, model: parsed.model || MODEL, stream: true };
    } catch {
      sendJson(res, 400, { error: { message: "Invalid JSON body" } });
      return;
    }

    const upstreamUrl = `${BASE_URL}/chat/completions`;
    const client =
      upstreamUrl.startsWith("https://") ? httpsRequest : httpRequest;

    const upstream = client(
      upstreamUrl,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        timeout: 60_000,
      },
      (upstreamRes) => {
        res.writeHead(upstreamRes.statusCode ?? 502, {
          "Content-Type": upstreamRes.headers["content-type"] ?? "application/json",
          ...CORS_HEADERS,
        });
        upstreamRes.pipe(res);
      }
    );

    upstream.on("timeout", () => upstream.destroy());
    upstream.on("error", (err) => {
      console.error("[ai-proxy] upstream error:", err.message);
      if (!res.headersSent) {
        sendJson(res, 502, {
          error: { message: `Upstream request failed: ${err.message}` },
        });
      } else {
        res.end();
      }
    });

    upstream.end(JSON.stringify(payload));
  });
});

server.listen(PORT, () => {
  console.log(`[ai-proxy] listening on http://localhost:${PORT}`);
  console.log(`[ai-proxy] forwarding to ${BASE_URL} (model: ${MODEL})`);
  console.log(
    API_KEY
      ? "[ai-proxy] API key loaded"
      : "[ai-proxy] WARNING: no API key set"
  );
});
