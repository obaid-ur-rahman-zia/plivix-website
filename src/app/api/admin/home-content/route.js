import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { getSupabaseAdmin, getSupabaseAdminConfigError } from "@/lib/supabase/adminServer";
import { readdir } from "node:fs/promises";
import path from "node:path";

/* The images the site uses when the CMS list is empty (public/images/...). */
async function folder(name) {
  try {
    const files = await readdir(path.join(process.cwd(), "public", "images", name));
    return files
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `/images/${name}/${f}`);
  } catch {
    return [];
  }
}

/* Home page images + text overrides (singleton row public.home_content). */

const MISSING =
  "The home_content table does not exist yet. Run `npm run db:push` (migration 20261211000001_home_content.sql) and reload.";

async function client(request) {
  if (!(await verifyAdminRequest(request))) return { res: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  const cfgErr = getSupabaseAdminConfigError();
  if (cfgErr) return { res: NextResponse.json({ error: cfgErr }, { status: 503 }) };
  const admin = getSupabaseAdmin();
  if (!admin) return { res: NextResponse.json({ error: "Supabase admin unavailable" }, { status: 503 }) };
  return { admin };
}

const missingTable = (error) => /home_content/.test(error?.message || "") && /does not exist|schema cache/i.test(error.message);

export async function GET(request) {
  const { admin, res } = await client(request);
  if (res) return res;
  const { data, error } = await admin.from("home_content").select("*").eq("id", 1).maybeSingle();
  if (error) return NextResponse.json({ error: missingTable(error) ? MISSING : error.message }, { status: 500 });
  const [hero, showcase] = await Promise.all([folder("hero"), folder("showcase")]);
  return NextResponse.json({
    data: data || { id: 1, media: {}, copy: {} },
    defaults: { hero, showcase: showcase[0] || null },
  });
}

function clean(body) {
  const media = body?.media && typeof body.media === "object" ? body.media : {};
  const hero = Array.isArray(media.hero) ? media.hero.filter((u) => typeof u === "string" && u.trim()).map((u) => u.trim()) : [];
  const showcase = typeof media.showcase === "string" && media.showcase.trim() ? media.showcase.trim() : null;

  const copy = {};
  for (const [loc, map] of Object.entries(body?.copy && typeof body.copy === "object" ? body.copy : {})) {
    if (!/^[a-z]{2}$/.test(loc) || !map || typeof map !== "object") continue;
    const kept = {};
    for (const [k, v] of Object.entries(map)) {
      if (typeof v === "string" && v.trim() && /^[\w.]+$/.test(k)) kept[k] = v;
    }
    if (Object.keys(kept).length) copy[loc] = kept;
  }
  return { media: { hero, showcase }, copy };
}

export async function PATCH(request) {
  const { admin, res } = await client(request);
  if (res) return res;
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const { media, copy } = clean(body);
  const { data, error } = await admin
    .from("home_content")
    .upsert({ id: 1, media, copy, updated_at: new Date().toISOString() }, { onConflict: "id" })
    .select()
    .single();
  if (error) return NextResponse.json({ error: missingTable(error) ? MISSING : error.message }, { status: 500 });
  revalidateTag("cms");
  revalidatePath("/", "layout");
  return NextResponse.json({ data });
}
