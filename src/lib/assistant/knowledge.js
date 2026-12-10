import {
  getAllProjects,
  getFaqs,
  getPricingPlans,
  getServices,
  getSiteSettings,
  getTeam,
} from "@/lib/supabase/queries";
import { dictionaries } from "@/lib/i18n/dictionary";

/**
 * Everything the assistant knows about Plivix, as small self-contained
 * chunks (one fact group each) for retrieval. Built from the live CMS
 * (services, projects, FAQs, team, pricing, contact) plus the site's own
 * copy (brand, process, care plan), so editing the CMS updates the
 * assistant too. English only: the model answers in the visitor's language.
 */

const list = (v) => {
  if (Array.isArray(v)) return v;
  try {
    const a = JSON.parse(v || "[]");
    return Array.isArray(a) ? a : [];
  } catch {
    return [];
  }
};
const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

export async function buildKnowledge() {
  const [services, projects, faqs, team, plans, settings] = await Promise.all([
    getServices(),
    getAllProjects(),
    getFaqs(),
    getTeam(),
    getPricingPlans(),
    getSiteSettings(),
  ]);
  const en = dictionaries.en;
  const chunks = [];
  const add = (title, text) => {
    const t = clean(text);
    if (t) chunks.push(`${title}: ${t}`);
  };

  const brand = en.pages?.about?.brand;
  add(
    "About Plivix",
    `Plivix Technologies is a software studio that designs and builds ERP and business systems, websites, web apps, mobile apps, AI automation and data analytics, from the first call to launch day, for clients worldwide. Fixed-price quotes; the client owns the source code. ${clean(en.heroV2?.lead)}`
  );
  if (brand)
    add(
      "Meaning of the name Plivix",
      `${brand.body} ${brand.parts.map((p) => `${p.k} = ${p.t} (${p.d})`).join(" ")} Motto: ${brand.motto} Pronounced "ply-vix".`
    );

  const addr = clean(settings?.address);
  add(
    "Contact",
    `Email ${settings?.contact_email || "contact@plivix-tech.com"}.${addr ? ` Office: ${addr}.` : ""} Use the contact form on the home page (Get a quote) to start a project; the team replies within one working day.`
  );
  const socials = Object.entries(settings?.socials || {}).filter(([, v]) => v);
  if (socials.length) add("Social links", socials.map(([k, v]) => `${k}: ${v}`).join(", "));

  const pv = en.processV2;
  if (pv?.steps)
    add(
      "How Plivix works (process)",
      `${pv.lead} ${pv.steps.map((s, i) => `${i + 1}. ${s.t} (${s.w}): ${s.d}`).join(" ")}`
    );

  const care = en.careV3;
  if (care)
    add(
      "After launch / care plan",
      `${care.lead} Care plans from $150 per month. ${(care.rows || []).map((r) => `${r.t}: ${r.d}`).join(" ")}`
    );

  for (const s of services)
    add(
      `Service: ${s.title}`,
      `${s.tagline || ""} ${s.description || ""} Features: ${list(s.features).join("; ")}. Tech: ${list(s.tech_stack).join(", ")}.`
    );

  for (const p of plans)
    add(
      `Pricing: ${p.name}`,
      `${p.tagline || ""} ${p.price_usd ? `From $${p.price_usd} (${p.price_note || ""}).` : "Custom quote."} Includes: ${list(p.features).join("; ")}.`
    );

  for (const p of projects)
    add(
      `Project: ${p.title}`,
      `${p.client ? `Client: ${p.client}. ` : ""}${p.category ? `${p.category}. ` : ""}${p.description || p.summary || ""} Tech: ${list(p.tech_stack).join(", ")}.${p.year ? ` Year ${p.year}.` : ""}`
    );

  for (const f of faqs) add(`FAQ: ${f.question}`, f.answer);

  if (team.length)
    add(
      "Team",
      `${team.length} people. ${team.map((m) => `${m.name} (${m.role})`).join(", ")}. Clients work directly with the founder and a small senior team. Full team page: /team.`
    );

  return chunks;
}
