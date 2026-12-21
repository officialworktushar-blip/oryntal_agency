import { SYSTEM_PROMPT } from "@/lib/chatbot/knowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_CHARS = 1000;
const MAX_HISTORY = 10;
const MINUTE_LIMIT = 20;
const HOUR_LIMIT = 120;

const MODELS = Array.from(
  new Set(
    [process.env.GROQ_MODEL, "llama-3.3-70b-versatile", "llama-3.1-8b-instant"].filter(
      (value): value is string => typeof value === "string" && value.trim().length > 0,
    ),
  ),
);

type HitEntry = { minute: number[]; hour: number[] };
const hits = new Map<string, HitEntry>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const ua = request.headers.get("user-agent") ?? "";
  let hash = 0;
  for (let i = 0; i < ua.length; i += 1) {
    hash = (hash * 31 + ua.charCodeAt(i)) | 0;
  }
  return `unknown:${hash}`;
}

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const minuteWindow = now - 60_000;
  const hourWindow = now - 3_600_000;
  const entry = hits.get(ip) ?? { minute: [], hour: [] };
  entry.minute = entry.minute.filter((t) => t > minuteWindow);
  entry.hour = entry.hour.filter((t) => t > hourWindow);
  if (entry.minute.length >= MINUTE_LIMIT || entry.hour.length >= HOUR_LIMIT) {
    hits.set(ip, entry);
    return false;
  }
  entry.minute.push(now);
  entry.hour.push(now);
  hits.set(ip, entry);
  return true;
}

type ChatRole = "user" | "assistant";
type ChatMessage = { role: ChatRole; content: string };

function sanitizeMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const rawMessages = (body as { messages?: unknown }).messages;
  if (!Array.isArray(rawMessages)) return null;

  const valid: ChatMessage[] = [];
  for (const item of rawMessages) {
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (role !== "user" && role !== "assistant") continue;
    if (typeof content !== "string") continue;
    const trimmed = content.trim().slice(0, MAX_CHARS);
    if (!trimmed) continue;
    valid.push({ role, content: trimmed });
  }

  const recent = valid.slice(-MAX_HISTORY);
  if (!recent.some((message) => message.role === "user")) return null;
  return recent;
}

function jsonError(error: string, status: number): Response {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

async function readErrorSnippet(response: Response): Promise<string> {
  try {
    const text = await response.text();
    return text.slice(0, 200).replace(/\s+/g, " ").trim();
  } catch {
    return "";
  }
}

type GroqDelta = {
  choices?: Array<{ delta?: { content?: unknown } }>;
};

type GroqNonStream = {
  choices?: Array<{ message?: { content?: unknown } }>;
};

async function requestGroq(
  apiKey: string,
  model: string,
  messages: ChatMessage[],
  stream: boolean,
): Promise<Response> {
  return fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      stream,
      temperature: 0.4,
      max_tokens: 500,
    }),
  });
}


async function readSseToText(upstream: Response): Promise<string> {
  const body = upstream.body;
  if (!body) return "";
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let out = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const data = trimmed.slice(5).trimStart();
        if (!data || data === "[DONE]") continue;
        try {
          const parsed = JSON.parse(data) as GroqDelta;
          const delta = parsed.choices?.[0]?.delta?.content;
          if (typeof delta === "string") out += delta;
        } catch {
          // ignore
        }
      }
    }
    const tail = buffer.trim();
    if (tail.startsWith("data:")) {
      const data = tail.slice(5).trimStart();
      if (data && data !== "[DONE]") {
        try {
          const parsed = JSON.parse(data) as GroqDelta;
          const delta = parsed.choices?.[0]?.delta?.content;
          if (typeof delta === "string") out += delta;
        } catch {
          // ignore
        }
      }
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {
      // no-op
    }
  }
  return out;
}

async function fetchNonStreamText(
  apiKey: string,
  model: string,
  messages: ChatMessage[],
): Promise<string | null> {
  try {
    const response = await requestGroq(apiKey, model, messages, false);
    if (!response.ok) {
      const snippet = await readErrorSnippet(response);
      console.error(`[chat] Non-stream fallback failed (${response.status}): ${snippet}`);
      return null;
    }
    const data = (await response.json()) as GroqNonStream;
    const content = data.choices?.[0]?.message?.content;
    return typeof content === "string" && content.trim() ? content : null;
  } catch (err) {
    console.error("[chat] Non-stream fallback error:", err instanceof Error ? err.message : "unknown");
    return null;
  }
}

export async function GET() {
  return Response.json(
    {
      ok: true,
      configured: Boolean(process.env.GROQ_API_KEY),
      models: MODELS,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey || !apiKey.trim()) {
      console.error("[chat] GROQ_API_KEY is not set");
      return jsonError("not_configured", 503);
    }

    const ip = getClientIp(request);
    if (!rateLimit(ip)) {
      return jsonError("rate_limited", 429);
    }

    let body: unknown = null;
    try {
      body = await request.json();
    } catch {
      return jsonError("bad_request", 400);
    }

    const messages = sanitizeMessages(body);
    if (!messages) {
      return jsonError("bad_request", 400);
    }

    for (const model of MODELS) {
      let upstream: Response;
      try {
        upstream = await requestGroq(apiKey, model, messages, true);
      } catch (err) {
        console.error(`[chat] Upstream request failed (${model}):`, err instanceof Error ? err.message : "unknown");
        continue;
      }

      if (!upstream.ok) {
        const snippet = await readErrorSnippet(upstream);
        console.error(`[chat] Groq error (${model}, ${upstream.status}): ${snippet}`);

        if (upstream.status === 401 || upstream.status === 403) {
          return jsonError("bad_key", 502);
        }
        if (upstream.status === 429) {
          return jsonError("upstream_rate_limited", 429);
        }
        if (upstream.status === 400 || upstream.status === 404 || /model/i.test(snippet)) {
          continue;
        }
        continue;
      }

      if (!upstream.body) {
        console.error(`[chat] Groq response missing body (${model})`);
        continue;
      }

      const collected = await readSseToText(upstream);
      if (collected.trim().length > 0) {
        return new Response(collected, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Accel-Buffering": "no",
          },
        });
      }

      const fallback = await fetchNonStreamText(apiKey, model, messages);
      if (fallback) {
        return new Response(fallback, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Accel-Buffering": "no",
          },
        });
      }

      console.error(`[chat] Empty response from model (${model}), trying next model`);
    }

    return jsonError("upstream_error", 502);
  } catch (err) {
    console.error("[chat] Unexpected error:", err instanceof Error ? err.message : "unknown");
    return jsonError("upstream_error", 502);
  }
}
