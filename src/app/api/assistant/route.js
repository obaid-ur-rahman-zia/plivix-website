import { buildKnowledge } from "@/lib/assistant/knowledge";

/**
 * Plivix assistant: retrieval-augmented answers from ChatGPT, kept short.
 *
 * 1. The company knowledge (lib/assistant/knowledge.js) is embedded once per
 *    server instance and cached; it is rebuilt when the CMS content changes.
 * 2. Each question is embedded and the few closest chunks are sent to the
 *    chat model together with the last few turns, nothing else.
 * 3. The reply is capped (max tokens) and streamed back as plain text.
 * 4. Sales: the model collects the visitor's name and email and calls
 *    send_lead; the lead is appended to the stream after LEAD_MARK and the
 *    browser emails it to the team (lib/site/sendEnquiry.js).
 *
 * Env: OPENAI_API_KEY (required), OPENAI_MODEL (default gpt-4o-mini),
 *      OPENAI_EMBED_MODEL (default text-embedding-3-small).
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";
const EMBED = process.env.OPENAI_EMBED_MODEL || "text-embedding-3-small";
const TOP_K = 4;
const MAX_TOKENS = 160; // two short sentences, or one lead hand-off (tool call)
const MAX_INPUT = 500;
const HISTORY = 8; // turns sent besides the question (enough to collect a lead)

// Marks the end of the text and the start of a lead (JSON) in the stream.
const LEAD_MARK = "\u001e";

const SYSTEM = `You are the Plivix Technologies website assistant and its friendly sales rep.
Goals: brief visitors about Plivix, help them pick the right service, and turn interested visitors into leads.
Style:
- One or two short, direct sentences. No greetings, filler, lists or markdown.
- Reply in the visitor's language.
Facts:
- Use only CONTEXT. If something is not there, say you are not sure and offer to connect them with the team.
- Never invent dates, clients or promises.
- Never mention prices, costs, budgets, rates or discounts. If asked what something costs, say pricing depends on the project and the team shares it after a short free call, then offer to take their name and email.
Selling:
- When a visitor describes a need, name the matching service and briefly say how Plivix would help, then invite them to start.
- When they show interest (a call, starting, cost of their project), ask for their name, then their email. One question per message. Optionally ask what they need if not clear yet.
- As soon as you have their name AND a valid email, call send_lead once with a one-line summary of what they want. Do not ask for anything else after that.
- Never pressure; if they decline, answer their questions.`;

const TOOLS = [
  {
    type: "function",
    function: {
      name: "send_lead",
      description: "Send the visitor's contact details and need to the Plivix team by email. Call once, when you have their name and a valid email.",
      parameters: {
        type: "object",
        properties: {
          name: { type: "string", description: "Visitor's name" },
          email: { type: "string", description: "Visitor's email address" },
          company: { type: "string", description: "Company, if given" },
          phone: { type: "string", description: "Phone or WhatsApp, if given" },
          service: { type: "string", description: "What they want built, e.g. ERP, website, mobile app" },
          summary: { type: "string", description: "One line: what they need and any timeline" },
        },
        required: ["name", "email", "summary"],
      },
    },
  },
];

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
      tools: TOOLS,
      tool_choice: "auto",
      parallel_tool_calls: false,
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
        let toolArgs = "";
        let toolName = "";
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
                const d = JSON.parse(data).choices?.[0]?.delta;
                if (d?.content) controller.enqueue(enc.encode(d.content));
                for (const tc of d?.tool_calls || []) {
                  if (tc.function?.name) toolName = tc.function.name;
                  if (tc.function?.arguments) toolArgs += tc.function.arguments;
                }
              } catch {}
            }
          }
          // a lead: hand it to the browser, which emails it (same EmailJS setup as the contact form)
          if (toolName === "send_lead" && toolArgs) {
            try {
              const a = JSON.parse(toolArgs);
              const lead = Object.fromEntries(
                ["name", "email", "company", "phone", "service", "summary"].map((k) => [k, String(a[k] ?? "").slice(0, 300)])
              );
              controller.enqueue(enc.encode(LEAD_MARK + JSON.stringify(lead)));
            } catch {}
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
