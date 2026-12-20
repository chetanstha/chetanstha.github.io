// Cloudflare Worker: AI chat backend for cshrestha.com.np
//
// Keeps the Gemini API key as a Worker secret (never in the browser), adds the
// resume knowledge base as the system instruction, enables Google Search
// grounding, and streams the reply to the site as SSE events:
//   {type:"meta", webSearch, model} · {type:"text", text} ·
//   {type:"sources", sources, queries, searchEntryPoint} · {type:"error", message} · {type:"done"}

import { callGemini, readGeminiStream, DEFAULT_MODEL } from "../../src/app/data/assistant.js";

const MAX_MESSAGES = 20;
const MAX_CHARS = 2000;
const RATE_LIMIT = { windowMs: 60_000, max: 12 };

// Best-effort per-isolate limiter. For stronger protection add a Cloudflare
// Rate Limiting rule on the Worker route.
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

function corsHeaders(origin, env) {
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const ok = origin && allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : allowed[0] || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}

function validate(body) {
  const messages = body && Array.isArray(body.messages) ? body.messages : null;
  if (!messages || messages.length === 0) return "messages must be a non-empty array";
  if (messages.length > MAX_MESSAGES) return `at most ${MAX_MESSAGES} messages`;
  for (const m of messages) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) return "invalid role";
    if (typeof m.content !== "string" || !m.content.trim()) return "invalid content";
    if (m.content.length > MAX_CHARS) return `each message must be under ${MAX_CHARS} characters`;
  }
  if (messages[messages.length - 1].role !== "user") return "last message must be from the user";
  return null;
}

async function pump(upstream, writer, meta) {
  const enc = new TextEncoder();
  const send = (obj) => writer.write(enc.encode(`data: ${JSON.stringify(obj)}\n\n`));
  await send({ type: "meta", ...meta });
  try {
    await readGeminiStream(upstream.body, (evt) => send(evt));
  } catch {
    await send({ type: "error", message: "The response was interrupted. Please try again." });
  } finally {
    await send({ type: "done" });
    await writer.close();
  }
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true, configured: Boolean(env.GEMINI_API_KEY) }, 200, cors);
    }
    if (request.method !== "POST" || (url.pathname !== "/" && url.pathname !== "/chat")) {
      return json({ error: "Not found" }, 404, cors);
    }
    if (!env.GEMINI_API_KEY) return json({ error: "Chat is not configured" }, 503, cors);

    const ip = request.headers.get("CF-Connecting-IP") || "local";
    if (rateLimited(ip)) return json({ error: "Too many messages. Please wait a minute." }, 429, cors);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid JSON" }, 400, cors);
    }
    const problem = validate(body);
    if (problem) return json({ error: problem }, 400, cors);

    const model = env.GEMINI_MODEL || DEFAULT_MODEL;
    const { res, webSearch, tier } = await callGemini({
      apiKey: env.GEMINI_API_KEY,
      model,
      messages: body.messages,
      search: env.ENABLE_WEB_SEARCH !== "false",
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("Gemini error", res.status, detail.slice(0, 500));
      const msg =
        res.status === 429
          ? "The AI is busy right now (rate limit). Please try again shortly."
          : "The AI service is unavailable right now.";
      return json({ error: msg }, 502, cors);
    }

    const { readable, writable } = new TransformStream();
    ctx.waitUntil(pump(res, writable.getWriter(), { webSearch, tools: tier, model }));
    return new Response(readable, {
      headers: {
        ...cors,
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    });
  },
};
