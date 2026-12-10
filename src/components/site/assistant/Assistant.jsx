"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, ArrowUpRight, RotateCcw, X } from "lucide-react";
import { BotAvatar } from "bot-avatars";
import { useI18n } from "@/components/I18nProvider";
import { useSiteSettings } from "@/components/SiteSettingsContext";
import { EMAIL_RE, sendEnquiry } from "@/lib/site/sendEnquiry";

/**
 * The Plivix assistant: a bot avatar in the bottom-right corner opens a
 * small chat that answers questions about Plivix from the company
 * knowledge (app/api/assistant). Replies stream in; the bot is "working"
 * while one is being written. The conversation lives in this tab only.
 *
 * Motion: the panel opens as a circle growing out of the launcher, its
 * parts stagger in, each message springs in from its own side, and the
 * typing dots bounce. All transform / opacity / clip-path; reduced motion
 * gets plain fades.
 */

// Plivix lavender body (the type's own colour is blue)
const BOT = "clover";
const LOOK = { color: "#c9bcff", saturation: 1.1, brightness: 1.05 };
const NUDGE_KEY = "plx_asst_nudged";
const spring = { type: "spring", stiffness: 420, damping: 34 };
const LEAD_MARK = "\u001e"; // the API appends a lead (JSON) after this mark

const panelV = {
  closed: { clipPath: "circle(0% at 100% 100%)", opacity: 0.6 },
  open: {
    clipPath: "circle(150% at 100% 100%)",
    opacity: 1,
    transition: { clipPath: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2 }, staggerChildren: 0.06, delayChildren: 0.12 },
  },
  exit: { clipPath: "circle(0% at 100% 100%)", opacity: 0, transition: { duration: 0.35, ease: [0.55, 0, 0.75, 0] } },
};
const partV = { closed: { opacity: 0, y: 14 }, open: { opacity: 1, y: 0, transition: spring } };

function Dots() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden>
      {[0, 1, 2].map((d) => (
        <motion.span
          key={d}
          className="h-1.5 w-1.5 rounded-full bg-[#d4cbff]"
          animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.14, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}

export default function Assistant() {
  const { t, locale } = useI18n();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [msgs, setMsgs] = useState([]); // { role, content }
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const list = useRef(null);
  const field = useRef(null);
  const abort = useRef(null);
  const leadSent = useRef(false);
  const site = useSiteSettings();

  // one gentle "ask me" bubble per session, a few seconds after load
  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(NUDGE_KEY);
    } catch {}
    if (seen) return;
    const show = setTimeout(() => setNudge(true), 6000);
    const hide = setTimeout(() => setNudge(false), 14000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setNudge(false);
    try {
      sessionStorage.setItem(NUDGE_KEY, "1");
    } catch {}
    const f = setTimeout(() => field.current?.focus({ preventScroll: true }), 350);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(f);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [msgs, busy, reduce]);

  useEffect(() => () => abort.current?.abort(), []);

  const ask = async (text) => {
    const q = text.trim().slice(0, 500);
    if (!q || busy) return;
    const next = [...msgs, { role: "user", content: q }];
    setMsgs([...next, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const ctrl = new AbortController();
    abort.current = ctrl;
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, locale }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const msg = (await res.text().catch(() => "")) || t("assistant.error");
        setMsgs([...next, { role: "assistant", content: msg }]);
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let raw = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        raw += dec.decode(value, { stream: true });
        setMsgs([...next, { role: "assistant", content: raw.split(LEAD_MARK)[0] }]);
      }
      const [text, leadJson] = raw.split(LEAD_MARK);
      let lead = null;
      try {
        lead = leadJson ? JSON.parse(leadJson) : null;
      } catch {}
      if (lead) {
        await handleLead(lead, [...next, ...(text.trim() ? [{ role: "assistant", content: text }] : [])]);
      } else if (!text.trim()) {
        setMsgs([...next, { role: "assistant", content: t("assistant.error") }]);
      }
    } catch (e) {
      if (e.name !== "AbortError") setMsgs([...next, { role: "assistant", content: t("assistant.error") }]);
    } finally {
      setBusy(false);
      abort.current = null;
    }
  };

  // The assistant collected a lead: email it to the team (plus a confirmation
  // to the visitor) through the same EmailJS setup as the contact form.
  const handleLead = async (lead, convo) => {
    const say = (content) => setMsgs([...convo, { role: "assistant", content }]);
    if (leadSent.current) return say(t("assistant.leadSent").replace("{name}", lead.name || ""));
    if (!lead.name || !EMAIL_RE.test(lead.email || "")) return say(t("assistant.error"));
    say(t("assistant.leadSending"));
    const transcript = convo.map((m) => `${m.role === "user" ? "Visitor" : "Assistant"}: ${m.content}`).join("\n");
    try {
      await sendEnquiry({
        name: lead.name,
        email: lead.email,
        company: lead.company,
        phone: lead.phone,
        service: lead.service,
        budget: lead.budget,
        message: `${lead.summary}

(Lead from the website AI assistant, language: ${locale})

--- Chat ---
${transcript}`,
      });
      leadSent.current = true;
      say(t("assistant.leadSent").replace("{name}", lead.name));
    } catch {
      say(t("assistant.leadFail").replace("{email}", site?.contact_email || "contact@plivix-tech.com"));
    }
  };

  const reset = () => {
    abort.current?.abort();
    setMsgs([]);
    setBusy(false);
    field.current?.focus({ preventScroll: true });
  };

  const suggestions = t("assistant.suggestions");
  const last = msgs.at(-1);
  const waiting = busy && last?.role === "assistant" && !last.content;
  const canSend = !busy && !!input.trim();

  return (
    <div className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] end-4 z-[60] flex flex-col items-end gap-3 sm:end-6">
      <AnimatePresence>
        {open ? (
          <motion.section
            key="panel"
            role="dialog"
            aria-label={t("assistant.name")}
            variants={reduce ? undefined : panelV}
            initial={reduce ? { opacity: 0 } : "closed"}
            animate={reduce ? { opacity: 1 } : "open"}
            exit={reduce ? { opacity: 0 } : "exit"}
            className="relative flex h-[min(580px,calc(100svh-200px))] w-[min(392px,calc(100vw-32px))] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#0f0d14] text-white shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]"
            style={{ willChange: "clip-path" }}
          >
            {/* soft lavender light at the top */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-48"
              style={{ background: "radial-gradient(120% 100% at 50% -20%, rgba(212,203,255,0.16), transparent 60%)" }}
            />

            {/* header */}
            <motion.header variants={partV} className="relative flex items-center gap-3 px-4 pb-3 pt-4">
              <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/[0.05] ring-1 ring-white/10">
                <BotAvatar type={BOT} {...LOOK} size={32} state={busy ? "working" : "default"} paused={!busy} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-[family-name:var(--font-heading)] text-[16px] font-semibold tracking-[-0.01em]">{t("assistant.name")}</p>
                <p className="flex items-center gap-1.5 truncate text-[12px] text-white/50">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/70 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={busy ? "b" : "i"}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                    >
                      {busy ? t("assistant.thinking") : t("assistant.sub")}
                    </motion.span>
                  </AnimatePresence>
                </p>
              </div>
              <AnimatePresence>
                {msgs.length ? (
                  <motion.button
                    key="reset"
                    type="button"
                    onClick={reset}
                    aria-label="New chat"
                    title="New chat"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    whileHover={{ rotate: -90 }}
                    whileTap={{ scale: 0.9 }}
                    className="grid h-9 w-9 place-items-center rounded-full text-white/55 outline-none transition-colors hover:bg-white/[0.07] hover:text-white focus-visible:ring-2 focus-visible:ring-[#d4cbff]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden />
                  </motion.button>
                ) : null}
              </AnimatePresence>
              <motion.button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("assistant.close")}
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="grid h-9 w-9 place-items-center rounded-full text-white/55 outline-none transition-colors hover:bg-white/[0.07] hover:text-white focus-visible:ring-2 focus-visible:ring-[#d4cbff]"
              >
                <X className="h-4 w-4" aria-hidden />
              </motion.button>
            </motion.header>
            <div className="mx-4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* messages; data-lenis-prevent lets the wheel scroll this list instead of the page */}
            <div ref={list} data-lenis-prevent className="relative flex-1 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
              {!msgs.length ? (
                <motion.div variants={partV} className="flex h-full flex-col">
                  <div className="flex flex-col items-center pb-5 pt-3 text-center">
                    <div className="grid h-[104px] w-[104px] place-items-center">
                      <BotAvatar type={BOT} {...LOOK} size={80} aria-hidden="true" />
                    </div>
                    <p dir="auto" className="mt-3 max-w-[30ch] text-[15px] leading-relaxed text-white/80">
                      {t("assistant.hello")}
                    </p>
                  </div>
                  {Array.isArray(suggestions) ? (
                    <ul className="mt-auto space-y-2">
                      {suggestions.map((s, i) => (
                        <motion.li
                          key={s}
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ ...spring, delay: 0.25 + i * 0.07 }}
                        >
                          <button
                            type="button"
                            onClick={() => ask(s)}
                            dir="auto"
                            className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-start text-[14px] text-white/80 outline-none transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#d4cbff]/40 hover:bg-[#d4cbff]/[0.07] hover:text-white focus-visible:ring-2 focus-visible:ring-[#d4cbff]"
                          >
                            {s}
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/35 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d4cbff] rtl:-scale-x-100" aria-hidden />
                          </button>
                        </motion.li>
                      ))}
                    </ul>
                  ) : null}
                </motion.div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {msgs.map((m, i) => {
                      const mine = m.role === "user";
                      if (!mine && !m.content) return null;
                      return (
                        <motion.div
                          key={i}
                          layout="position"
                          initial={{ opacity: 0, y: 10, x: mine ? 16 : -16, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                          transition={spring}
                          style={{ transformOrigin: mine ? "bottom right" : "bottom left" }}
                          className={`flex items-end gap-2 ${mine ? "justify-end" : ""}`}
                        >
                          {!mine ? (
                            <span className="mb-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/[0.05] ring-1 ring-white/10">
                              <BotAvatar type={BOT} {...LOOK} size={20} paused aria-hidden="true" />
                            </span>
                          ) : null}
                          <p
                            dir="auto"
                            className={`max-w-[80%] whitespace-pre-line px-3.5 py-2.5 text-[14px] leading-relaxed ${
                              mine
                                ? "rounded-[18px] rounded-ee-md bg-[#d4cbff] text-[#140f30]"
                                : "rounded-[18px] rounded-es-md border border-white/[0.06] bg-white/[0.05] text-white/90"
                            }`}
                          >
                            {m.content}
                          </p>
                        </motion.div>
                      );
                    })}
                    {waiting ? (
                      <motion.div
                        key="typing"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-end gap-2"
                        aria-label={t("assistant.thinking")}
                      >
                        <span className="mb-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/[0.05] ring-1 ring-white/10">
                          <BotAvatar type={BOT} {...LOOK} size={20} state="working" aria-hidden="true" />
                        </span>
                        <span className="rounded-[18px] rounded-es-md border border-white/[0.06] bg-white/[0.05] px-4 py-3.5">
                          <Dots />
                        </span>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* composer */}
            <motion.form
              variants={partV}
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="relative px-3 pb-3 pt-2"
            >
              <div className="flex items-center gap-2 rounded-[20px] border border-white/10 bg-white/[0.04] py-1.5 pe-1.5 ps-4 transition-[border-color,box-shadow] duration-300 focus-within:border-[#d4cbff]/50 focus-within:shadow-[0_0_0_4px_rgba(212,203,255,0.08)]">
                <input
                  ref={field}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={500}
                  dir="auto"
                  placeholder={t("assistant.placeholder")}
                  aria-label={t("assistant.placeholder")}
                  className="min-w-0 flex-1 bg-transparent py-1.5 text-[14px] text-white placeholder:text-white/35"
                  style={{ outline: "none", boxShadow: "none" }}
                />
                <motion.button
                  type="submit"
                  disabled={!canSend}
                  aria-label={t("assistant.send")}
                  animate={{ scale: canSend ? 1 : 0.88, opacity: canSend ? 1 : 0.35, rotate: canSend ? 0 : -45 }}
                  whileHover={canSend ? { scale: 1.08 } : undefined}
                  whileTap={canSend ? { scale: 0.92 } : undefined}
                  transition={spring}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#d4cbff] text-[#140f30] outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden />
                </motion.button>
              </div>
              <p className="mt-2 px-2 text-center text-[11px] text-white/30">{t("assistant.note")}</p>
            </motion.form>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <div className="relative">
        {/* one-time "ask me" bubble */}
        <AnimatePresence>
          {nudge && !open ? (
            <motion.button
              key="nudge"
              type="button"
              onClick={() => setOpen(true)}
              initial={{ opacity: 0, x: 12, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.95 }}
              transition={spring}
              style={{ transformOrigin: "right center" }}
              className="absolute end-[80px] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full rounded-ee-md border border-white/10 bg-[#0f0d14] px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)]"
            >
              {t("assistant.sub")} <span aria-hidden>👋</span>
            </motion.button>
          ) : null}
        </AnimatePresence>

        {/* launcher: the bot; while open it turns into a close button */}
        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? t("assistant.close") : t("assistant.open")}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={spring}
          className="relative grid h-[72px] w-[72px] place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#d4cbff]"
        >
          {!open && !reduce ? (
            <span aria-hidden className="pointer-events-none absolute inset-2 rounded-full ring-1 ring-[#d4cbff]/50 motion-safe:animate-ping [animation-duration:2.6s]" />
          ) : null}
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="x"
                initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                transition={spring}
                className="grid h-10 w-10 place-items-center rounded-full bg-[#d4cbff] text-[#140f30]"
              >
                <X className="h-5 w-5" aria-hidden />
              </motion.span>
            ) : (
              <motion.span
                key="bot"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={spring}
                className="grid place-items-center"
              >
                {/* still unless hovered or answering: the fur is redrawn every frame
                    while it moves, and this button is always on screen */}
                <BotAvatar type={BOT} {...LOOK} size={64} state={busy ? "working" : "default"} paused={!(hover || busy)} aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
