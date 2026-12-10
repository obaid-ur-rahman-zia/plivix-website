"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Trash2, RotateCcw } from "lucide-react";
import { dictionaries } from "@/lib/i18n/dictionary";

/*
 * Home page editor: the photos (hero carousel, service previews, process
 * cards, footer strip), the showcase screen, and every piece of home page
 * text in all four languages. Text left empty keeps the built-in wording,
 * shown greyed as the placeholder.
 */

const LANGS = [
  { id: "en", label: "English" },
  { id: "bn", label: "বাংলা" },
  { id: "ar", label: "العربية", dir: "rtl" },
  { id: "zh", label: "中文" },
];

// home page sections, in page order, mapped to their dictionary groups
const SECTIONS = [
  { key: "heroV2", label: "Hero" },
  { key: "hero", label: "Showcase screen (under the hero)" },
  { key: "workV2", label: "Selected work" },
  { key: "servicesV2", label: "Services" },
  { key: "processV2", label: "Process" },
  { key: "brandV2", label: "Brand / motto" },
  { key: "voicesV2", label: "Testimonials" },
  { key: "revealV2", label: "Scrolling statement" },
  { key: "careV3", label: "Care plan" },
  { key: "faqV2", label: "FAQ" },
  { key: "ctaV2", label: "Final call to action" },
  { key: "formV2", label: "Contact form — headings" },
  { key: "contact", label: "Contact form — fields" },
  { key: "footerV2", label: "Footer" },
  { key: "nav", label: "Navigation" },
];

const input =
  "w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-fg-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]";
const card = "rounded-2xl border border-[var(--color-line)] bg-[var(--color-bg-elev)] p-5 md:p-6";
const btn =
  "inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-4 py-2 text-xs text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] disabled:opacity-40";

/** every text leaf of a dictionary group as [dottedPath, defaultText] */
function leaves(obj, prefix) {
  if (typeof obj === "string") return [[prefix, obj]];
  if (!obj || typeof obj !== "object") return [];
  return Object.entries(obj).flatMap(([k, v]) => leaves(v, `${prefix}.${k}`));
}

/** "processV2.steps.0.t" → "steps › 1 › t" */
function pretty(path, section) {
  return path
    .slice(section.length + 1)
    .split(".")
    .map((p) => (/^\d+$/.test(p) ? `#${Number(p) + 1}` : p))
    .join(" › ");
}

async function upload(file, folder) {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const fd = new FormData();
  fd.append("file", file);
  fd.append("path", `home/${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd, credentials: "include" });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || !j.publicUrl) throw new Error(j.error || "Upload failed");
  return j.publicUrl;
}

export default function HomeContentPanel() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);
  const [defaults, setDefaults] = useState({ hero: [], showcase: null });
  const [hero, setHero] = useState([]); // [] = use defaults
  const [showcase, setShowcase] = useState(null);
  const [copy, setCopy] = useState({});
  const [lang, setLang] = useState("en");
  const [open, setOpen] = useState("heroV2");
  const heroFile = useRef(null);
  const showFile = useRef(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/home-content", { credentials: "include" });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Failed to load");
      setDefaults(j.defaults || { hero: [], showcase: null });
      setHero(Array.isArray(j.data?.media?.hero) ? j.data.media.hero : []);
      setShowcase(j.data?.media?.showcase || null);
      setCopy(j.data?.copy || {});
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const custom = hero.length > 0;
  const shown = custom ? hero : defaults.hero;

  // any edit to the photo list starts from what the site shows today
  const editHero = (fn) => setHero((h) => fn(h.length ? [...h] : [...defaults.hero]));
  const move = (i, d) =>
    editHero((h) => {
      const j = i + d;
      if (j < 0 || j >= h.length) return h;
      [h[i], h[j]] = [h[j], h[i]];
      return h;
    });

  const addPhotos = async (files) => {
    setBusy(true);
    setError(null);
    try {
      const urls = [];
      for (const f of files) urls.push(await upload(f, "hero"));
      editHero((h) => [...h, ...urls]);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const setShowFile = async (file) => {
    setBusy(true);
    setError(null);
    try {
      setShowcase(await upload(file, "showcase"));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const setText = (path, v) =>
    setCopy((c) => ({ ...c, [lang]: { ...(c[lang] || {}), [path]: v } }));

  const save = async () => {
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/home-content", {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ media: { hero, showcase }, copy }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Save failed");
      setSaved(true);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const dict = dictionaries[lang] || dictionaries.en;
  const dir = LANGS.find((l) => l.id === lang)?.dir;
  const edited = useMemo(() => {
    const m = copy[lang] || {};
    return Object.fromEntries(
      SECTIONS.map((s) => [s.key, Object.keys(m).filter((k) => k.startsWith(`${s.key}.`) && m[k]?.trim()).length])
    );
  }, [copy, lang]);

  if (loading) return <p className="text-sm text-[var(--color-fg-muted)]">Loading home page content…</p>;

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</div>
      )}

      {/* ---------------- photos ---------------- */}
      <section className={`${card} space-y-5`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-lg">Home page photos</h2>
            <p className="mt-1 max-w-xl text-xs text-[var(--color-fg-muted)]">
              Used by the hero carousel, service previews, process cards and the footer strip, in this order.
              {custom ? null : " Showing the built-in photos; any change below makes this list your own."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              ref={heroFile}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(e) => {
                const f = Array.from(e.target.files || []);
                e.target.value = "";
                if (f.length) addPhotos(f);
              }}
            />
            <button type="button" className={btn} disabled={busy} onClick={() => heroFile.current?.click()}>
              <ImagePlus className="h-4 w-4" aria-hidden />
              {busy ? "Uploading…" : "Add photos"}
            </button>
            {custom && (
              <button type="button" className={btn} onClick={() => setHero([])} title="Go back to the built-in photos">
                <RotateCcw className="h-4 w-4" aria-hidden />
                Reset to built-in
              </button>
            )}
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((src, i) => (
            <li key={`${src}-${i}`} className="group overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-bg)]">
              <div className="relative aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white">
                  {i + 1}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1 px-2 py-1.5">
                <div className="flex gap-1">
                  <button type="button" aria-label="Move earlier" className="rounded-md p-1.5 hover:bg-white/5 disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)}>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" aria-label="Move later" className="rounded-md p-1.5 hover:bg-white/5 disabled:opacity-30" disabled={i === shown.length - 1} onClick={() => move(i, 1)}>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  aria-label="Remove photo"
                  className="rounded-md p-1.5 text-red-300/80 hover:bg-red-500/10 disabled:opacity-30"
                  disabled={shown.length <= 1}
                  onClick={() => editHero((h) => h.filter((_, j) => j !== i))}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="border-t border-[var(--color-line)] pt-5">
          <h3 className="text-sm font-medium">Showcase screen</h3>
          <p className="mt-1 text-xs text-[var(--color-fg-muted)]">The big tilting screen right under the hero (“Software that runs your business”).</p>
          <div className="mt-3 flex flex-wrap items-end gap-4">
            <div className="relative aspect-[16/10] w-72 overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-bg)]">
              {showcase || defaults.showcase ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={showcase || defaults.showcase} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
              ) : (
                <span className="absolute inset-0 grid place-items-center px-4 text-center text-xs text-[var(--color-fg-subtle)]">
                  Using the Distribution System project cover
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                ref={showFile}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (f) setShowFile(f);
                }}
              />
              <button type="button" className={btn} disabled={busy} onClick={() => showFile.current?.click()}>
                <ImagePlus className="h-4 w-4" aria-hidden />
                Replace image
              </button>
              {showcase && (
                <button type="button" className={btn} onClick={() => setShowcase(null)}>
                  <RotateCcw className="h-4 w-4" aria-hidden />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- text ---------------- */}
      <section className={`${card} space-y-5`}>
        <div>
          <h2 className="font-display text-lg">Home page text</h2>
          <p className="mt-1 max-w-xl text-xs text-[var(--color-fg-muted)]">
            The grey text is what the site shows now. Type to replace it; clear a field to go back to the original. Each language is edited separately.
          </p>
        </div>

        <div role="tablist" className="flex flex-wrap gap-2">
          {LANGS.map((l) => (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={lang === l.id}
              onClick={() => setLang(l.id)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                lang === l.id
                  ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                  : "border border-[var(--color-line)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="divide-y divide-[var(--color-line)] rounded-xl border border-[var(--color-line)]">
          {SECTIONS.filter((s) => dict[s.key]).map((s) => {
            const isOpen = open === s.key;
            const fields = isOpen ? leaves(dict[s.key], s.key) : [];
            return (
              <div key={s.key}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : s.key)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm hover:bg-white/[0.02]"
                >
                  <span className="font-medium">{s.label}</span>
                  <span className="flex items-center gap-3 text-xs text-[var(--color-fg-subtle)]">
                    {edited[s.key] ? <span className="text-[var(--color-accent)]">{edited[s.key]} edited</span> : null}
                    <span>{isOpen ? "−" : "+"}</span>
                  </span>
                </button>
                {isOpen && (
                  <div className="grid gap-4 px-4 pb-5 pt-1 md:grid-cols-2">
                    {fields.map(([path, def]) => {
                      const v = copy[lang]?.[path] ?? "";
                      const long = def.length > 70;
                      return (
                        <label key={path} className={`block space-y-1 ${long ? "md:col-span-2" : ""}`}>
                          <span className="block font-mono text-[11px] text-[var(--color-fg-subtle)]">{pretty(path, s.key)}</span>
                          {long ? (
                            <textarea dir={dir} rows={3} value={v} placeholder={def} onChange={(e) => setText(path, e.target.value)} className={`${input} resize-y`} />
                          ) : (
                            <input dir={dir} type="text" value={v} placeholder={def} onChange={(e) => setText(path, e.target.value)} className={input} />
                          )}
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--color-line)] bg-[var(--color-bg-elev)]/95 p-3 backdrop-blur">
        <button
          type="button"
          disabled={saving || busy}
          onClick={save}
          className="rounded-full bg-[var(--color-accent)] px-6 py-2.5 text-sm font-medium text-[var(--color-on-accent)] disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save home page"}
        </button>
        <button type="button" disabled={saving} onClick={load} className={btn}>
          Discard changes
        </button>
        {saved && <span className="text-xs text-[var(--color-accent)]">Saved — the live site updates within a few seconds.</span>}
      </div>
    </div>
  );
}
