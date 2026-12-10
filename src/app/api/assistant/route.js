import { buildKnowledge } from "@/lib/assistant/knowledge";

/**
 * Plivix assistant: retrieval-augmented answers from ChatGPT, kept short.
 *
 * 1. The company knowledge (lib/assistant/knowledge.js) is embedded once per
 *    server instance and cached; it is rebuilt when the CMS content changes.
 * 2. Each question is embedded and the few closest chunks are sent to the
 *    chat model together with the last few turns, nothing else.
 * 3. The reply is capped (max tokens) and streamed back as plain text.
 *
 * Env: OPENAI_API_KEY (required), OPENAI_MODEL (default gpt-4o-mini),
 *      OPENAI_EMBED_MODEL (default text-embedding-3-small).
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";
const EMBED = process.env.OPENAI_EMBED_MODEL || "text-embedding-3-small";
const TOP_K = 4;
const MAX_TOKENS = 90; // about two short sentences
const MAX_INPUT = 500;
const HISTORY = 4; // turns sent to the model besides the question

const SYSTEM = `You are the Plivix Technologies website assistant. Brief visitors about Plivix.
Rules:
- Answer in one or two short, direct sentences. No greetings, filler, lists or markdown.
- Use only the facts given in CONTEXT. If the answer is not there, say you are not sure and suggest emailing the team or using the contact form.
- Never invent prices, dates, clients or promises.
- Reply in the visitor's language.
- For quotes or project starts, point to the contact form ("Get a quote").`;

/* ---------- knowledge index, cached per server instance ---------- */
let index = null; // { key, at, items: [{ text, vec }] }
const INDEX_TTL = 10 * 60 * 1000;

async function openai(path, body) {
  const res = await fetch(`https://api.openai.com/v1/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`OpenAI ${path} ${res.status}: ${detail.slice(0, 200)}`);
  }
  return res;
}

async function embed(texts) {
  const res = await openai("embeddings", { model: EMBED, input: texts });
  const { data } = await res.json();
  return data.sort((a, b) => a.index - b.index).map((d) => d.embedding);
}

async function getIndex() {
  if (index && Date.now() - index.at < INDEX_TTL) return index;
  const chunks = await buildKnowledge();
  const key = chunks.join("\u0000");
  if (index && index.key === key) {
    index.at = Date.now();
    return index;
  }
  const vecs = await embed(chunks);
  index = { key, at: Date.now(), items: chunks.map((text, i) => ({ text, vec: vecs[i] })) };
  return index;
}

const dot = (a, b) => {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s; // OpenAI embeddings are unit length, so this is cosine similarity
};

/* ---------- tiny per-IP rate limit (per instance) ---------- */
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 20;
}

export async function POST(request) {
  if (!process.env.OPENAI_API_KEY) {
    return new Response("The assistant is not set up yet. Please use the contact form.", { status: 503 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return new Response("Too many questions for now. Please try again in a few minutes.", { status: 429 });

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  const msgs = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_INPUT) }));
  const question = msgs.at(-1);
  if (!question || question.role !== "user") return new Response("Bad request", { status: 400 });

  try {
    const { items } = await getIndex();
    const [q] = await embed([question.content]);
    const context = items
      .map((it) => ({ it, s: dot(q, it.vec) }))
      .sort((a, b) => b.s - a.s)
      .slice(0, TOP_K)
      .map(({ it }) => it.text)
      .join("\n");

    const res = await openai("chat/completions", {
      model: MODEL,
      stream: true,
      temperature: 0.2,
      max_tokens: MAX_TOKENS,
      messages: [
        { role: "system", content: `${SYSTEM}\n\nCONTEXT:\n${context}` },
        ...msgs.slice(-(HISTORY + 1)),
      ],
    });

    // OpenAI server-sent events -> plain text stream
    const enc = new TextEncoder();
    const dec = new TextDecoder();
    const stream = new ReadableStream({
      async start(controller) {
        const reader = res.body.getReader();
        let buf = "";
        try {
          for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            const lines = buf.split("\n");
            buf = lines.pop();
            for (const line of lines) {
              const data = line.startsWith("data:") ? line.slice(5).trim() : "";
              if (!data || data === "[DONE]") continue;
              try {
                const delta = JSON.parse(data).choices?.[0]?.delta?.content;
                if (delta) controller.enqueue(enc.encode(delta));
              } catch {}
            }
          }
        } finally {
          controller.close();
        }
      },
    });
    return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("[assistant]", e.message);
    return new Response("Sorry, I can't answer right now. Please use the contact form or email us.", { status: 502 });
  }
}
