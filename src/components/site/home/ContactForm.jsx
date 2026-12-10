"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { useSiteSettings } from "@/components/SiteSettingsContext";
import { Eyebrow, revealIn, SECTION_X, WRAP } from "../ui";

gsap.registerPlugin(useGSAP);

/**
 * Contact form. Sends through EmailJS exactly like the previous contact
 * page: one email to Plivix (owner template) and a confirmation to the
 * sender (sender template), with the same field names.
 */

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_h5px9eg";
const EMAILJS_TEMPLATE_OWNER = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_OWNER || "template_s7qxn9l";
const EMAILJS_TEMPLATE_SENDER = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_SENDER || "template_4rnbj33";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "fnuDw7BBMoDaMZA6t";

const EMPTY = { name: "", email: "", company: "", phone: "", budget: "", service: "", message: "" };

/* Custom listbox: the native <select> popup can't be styled and looked
   like an OS widget inside the dark form. */
function Choice({ id, name, label, value, onChange, options = [], placeholder }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrap = useRef(null);
  const btn = useRef(null);

  useEffect(() => {
    if (!open) return;
    const away = (e) => !wrap.current?.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const pick = (o) => {
    onChange({ target: { name, value: o } });
    setOpen(false);
    btn.current?.focus();
  };

  const onKey = (e) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(Math.max(0, options.indexOf(value)));
        return;
      }
      const d = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a + d + options.length) % options.length);
    }
    if ((e.key === "Enter" || e.key === " ") && open && active >= 0) {
      e.preventDefault();
      pick(options[active]);
    }
  };

  return (
    <div ref={wrap} className="relative">
      <span id={`${id}-label`} className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
        {label}
      </span>
      <button
        ref={btn}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}`}
        onClick={() => {
          setOpen((o) => !o);
          setActive(Math.max(0, options.indexOf(value)));
        }}
        onKeyDown={onKey}
        className={`flex w-full items-center justify-between gap-3 border-0 border-b bg-transparent px-0 pb-3 pt-2 text-start text-[16px] outline-none transition-colors ${
          open ? "border-[var(--color-accent)]" : "border-[var(--color-line-strong)] focus-visible:border-[var(--color-accent)]"
        } ${value ? "text-[var(--color-fg)]" : "text-[var(--color-fg-subtle)]"}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-[var(--color-fg-subtle)] transition-transform duration-300 ${open ? "rotate-180 text-[var(--color-accent)]" : ""}`}
        />
      </button>
      <input type="hidden" name={name} value={value} />

      <AnimatePresence>
        {open ? (
          <motion.ul
            role="listbox"
            aria-labelledby={`${id}-label`}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute inset-x-0 top-[calc(100%+8px)] z-30 max-h-72 overflow-auto rounded-2xl border border-white/10 bg-[#141218] p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
          >
            {options.map((o, i) => {
              const sel = o === value;
              return (
                <li
                  key={o}
                  role="option"
                  aria-selected={sel}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => pick(o)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
                    i === active ? "bg-white/[0.06]" : ""
                  } ${sel ? "text-[var(--color-accent)]" : "text-white/80"}`}
                >
                  <span>{o}</span>
                  {sel ? <Check size={15} className="shrink-0" /> : null}
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, name, type = "text", value, onChange, required, as, options, placeholder, autoComplete }) {
  const id = `cf-${name}`;
  if (as === "select")
    return <Choice id={id} name={name} label={label} value={value} onChange={onChange} options={options} placeholder={placeholder} />;
  const base =
    "peer w-full border-0 border-b border-[var(--color-line-strong)] bg-transparent px-0 pb-3 pt-2 text-[16px] text-[var(--color-fg)] outline-none transition-colors placeholder:text-[var(--color-fg-subtle)] focus:border-[var(--color-accent)]";
  return (
    <label htmlFor={id} className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
        {label}
        {required ? <span aria-hidden className="text-[var(--color-accent)]"> *</span> : null}
      </span>
      {as === "textarea" ? (
        <textarea id={id} name={name} value={value} onChange={onChange} required={required} rows={4} placeholder={placeholder} className={`${base} resize-none`} />
      ) : (
        <input id={id} name={name} type={type} value={value} onChange={onChange} required={required} autoComplete={autoComplete} className={base} />
      )}
    </label>
  );
}

export default function ContactForm() {
  const { t, locale } = useI18n();
  const site = useSiteSettings();
  const root = useRef(null);
  const [data, setData] = useState(EMPTY);
  const [status, setStatus] = useState({ loading: false, sent: false, error: "" });
  const steps = t("contact.steps");
  const email = site?.contact_email || "contact@plivix-tech.com";

  useGSAP(() => revealIn(root.current, { stagger: 0.05 }), { scope: root, dependencies: [locale] });

  const onChange = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!data.name || !data.email || !data.message) return;
    setStatus({ loading: true, sent: false, error: "" });
    try {
      const { default: emailjs } = await import("emailjs-com");
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_OWNER, data, EMAILJS_PUBLIC_KEY);
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_SENDER, { name: data.name, email: data.email, title: data.service }, EMAILJS_PUBLIC_KEY);
      setStatus({ loading: false, sent: true, error: "" });
      setData(EMPTY);
    } catch {
      setStatus({ loading: false, sent: false, error: t("contact.error") });
    }
  };

  return (
    <section ref={root} id="contact-form" className={`${SECTION_X} pb-[clamp(56px,8vw,120px)] pt-[clamp(32px,5vw,72px)]`}>
      <div className={`${WRAP} grid gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20`}>
        <div>
          <Eyebrow>{t("formV2.formEyebrow")}</Eyebrow>
          <h2 data-reveal className="mt-4 text-[clamp(32px,4vw,54px)] font-medium leading-[1.04] tracking-[-0.04em]">
            {t("contact.h1a")} <span className="text-[var(--color-accent)]">{t("contact.h1b")}</span>.
          </h2>
          <p data-reveal className="mt-5 max-w-[400px] text-[15px] leading-relaxed text-[var(--color-fg-muted)]">
            {t("contact.lead")}
          </p>

          {Array.isArray(steps) ? (
            <div data-reveal className="mt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">{t("contact.next")}</p>
              <ol className="mt-4 space-y-3">
                {steps.map((s, i) => (
                  <li key={i} className="flex gap-4 text-[14.5px] text-[var(--color-fg-muted)]">
                    <span className="font-mono text-[12px] text-[var(--color-fg-subtle)]">{String(i + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          <p data-reveal className="mt-10 text-[14px] text-[var(--color-fg-muted)]">
            {t("formV2.formNote")}{" "}
            <a href={`mailto:${email}`} className="font-medium text-[var(--color-fg)] underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]">
              {email}
            </a>
          </p>
        </div>

        <div data-reveal className="relative rounded-[clamp(20px,2.2vw,28px)] border border-[var(--color-line)] bg-[var(--color-bg-elev)] p-[clamp(24px,3.4vw,48px)]">
          {status.sent ? (
            <div role="status" className="flex min-h-[420px] flex-col items-start justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                <Check className="h-6 w-6" strokeWidth={2.2} aria-hidden />
              </span>
              <p className="mt-6 text-[clamp(24px,2.4vw,32px)] font-medium tracking-[-0.03em]">{t("contact.sent")}</p>
              <p className="mt-2 text-[15px] text-[var(--color-fg-muted)]">{t("contact.sentText")}</p>
              <button
                type="button"
                onClick={() => setStatus({ loading: false, sent: false, error: "" })}
                className="mt-8 text-[14px] font-semibold text-[var(--color-accent)] underline-offset-4 hover:underline"
              >
                {t("formV2.formEyebrow")}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-7 sm:grid-cols-2" noValidate={false}>
              <Field label={t("contact.name")} name="name" value={data.name} onChange={onChange} required autoComplete="name" />
              <Field label={t("contact.email")} name="email" type="email" value={data.email} onChange={onChange} required autoComplete="email" />
              <Field label={t("contact.company")} name="company" value={data.company} onChange={onChange} autoComplete="organization" />
              <Field label={t("contact.phone")} name="phone" type="tel" value={data.phone} onChange={onChange} autoComplete="tel" />
              <Field label={t("contact.service")} name="service" as="select" options={t("contact.serviceOpts")} placeholder={t("contact.select")} value={data.service} onChange={onChange} />
              <Field label={t("contact.budget")} name="budget" as="select" options={t("contact.budgetOpts")} placeholder={t("contact.select")} value={data.budget} onChange={onChange} />
              <div className="sm:col-span-2">
                <Field label={t("contact.message")} name="message" as="textarea" placeholder={t("contact.placeholder")} value={data.message} onChange={onChange} required />
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" disabled={status.loading} className="group inline-flex h-12 items-center gap-1 outline-none disabled:opacity-60">
                  <span className="plx-glassbtn flex h-full items-center rounded-full px-6 text-[14px] font-semibold group-focus-visible:ring-2 group-focus-visible:ring-[var(--color-fg)]">
                    {status.loading ? t("contact.sending") : t("contact.send")}
                  </span>
                  <span aria-hidden className="plx-glassbtn flex aspect-square h-full items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-45 rtl:-scale-x-100" strokeWidth={2} />
                  </span>
                </button>
                {status.error ? (
                  <p role="alert" className="text-[14px] text-rose-600">
                    {status.error}
                  </p>
                ) : null}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
