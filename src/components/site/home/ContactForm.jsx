"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { useSiteSettings } from "@/components/SiteSettingsContext";
import { Eyebrow, revealIn, SECTION_X, WRAP } from "../ui";
import { sendEnquiry } from "@/lib/site/sendEnquiry";

gsap.registerPlugin(useGSAP);

/**
 * Contact form. Sends through EmailJS exactly like the previous contact
 * page: one email to Plivix (owner template) and a confirmation to the
 * sender (sender template), with the same field names.
 */


const EMPTY = { name: "", email: "", company: "", phone: "", service: "", message: "" };

/* Boxed fields: a plain label above a bordered box that lights up in the
   accent colour on focus, so the form reads as a form at a glance. */
const LABEL = "mb-2 block text-[13.5px] font-medium text-[var(--color-fg)]";
const BOX =
  "w-full rounded-[14px] border border-[var(--color-line-strong)] bg-[var(--color-bg)] px-4 text-[15.5px] text-[var(--color-fg)] transition-[border-color,box-shadow] duration-200 placeholder:text-[var(--color-fg-subtle)] hover:border-[var(--color-fg-subtle)] focus:border-[var(--color-accent)] focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-accent)_22%,transparent)]";
const NO_OUTLINE = { outline: "none" }; // the box shows its own focus state

function Field({ label, name, type = "text", value, onChange, required, as, placeholder, autoComplete }) {
  const id = `cf-${name}`;
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
        {required ? <span aria-hidden className="text-[var(--color-accent)]"> *</span> : null}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows={5}
          placeholder={placeholder}
          className={`${BOX} resize-y py-3.5 leading-relaxed`}
          style={NO_OUTLINE}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className={`${BOX} h-[52px]`}
          style={NO_OUTLINE}
        />
      )}
    </div>
  );
}

/* "What do you need?" as visible choices (single select, click again to clear). */
function Chips({ label, name, value, onChange, options = [] }) {
  return (
    <fieldset>
      <legend className={LABEL}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o === value;
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onChange({ target: { name, value: on ? "" : o } })}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-[14px] outline-none transition-[background-color,border-color,color] duration-200 focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                on
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                  : "border-[var(--color-line-strong)] bg-[var(--color-bg)] text-[var(--color-fg-muted)] hover:border-[var(--color-fg-subtle)] hover:text-[var(--color-fg)]"
              }`}
            >
              {on ? <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden /> : null}
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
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
      await sendEnquiry(data);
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
            <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <Field label={t("contact.name")} name="name" value={data.name} onChange={onChange} required autoComplete="name" />
              <Field label={t("contact.email")} name="email" type="email" value={data.email} onChange={onChange} required autoComplete="email" placeholder="you@company.com" />
              <Field label={t("contact.company")} name="company" value={data.company} onChange={onChange} autoComplete="organization" />
              <Field label={t("contact.phone")} name="phone" type="tel" value={data.phone} onChange={onChange} autoComplete="tel" />
              {/* no budget question: nothing about pricing on the site */}
              <div className="pt-1 sm:col-span-2">
                <Chips label={t("contact.service")} name="service" value={data.service} onChange={onChange} options={t("contact.serviceOpts")} />
              </div>
              <div className="sm:col-span-2">
                <Field label={t("contact.message")} name="message" as="textarea" placeholder={t("contact.placeholder")} value={data.message} onChange={onChange} required />
              </div>

              <div className="space-y-3 pt-1 sm:col-span-2">
                <button
                  type="submit"
                  disabled={status.loading}
                  className="group flex h-14 w-full items-center justify-center gap-2 rounded-[14px] bg-[var(--color-accent)] text-[15px] font-semibold text-[var(--color-on-accent)] outline-none transition-[transform,filter] duration-200 hover:brightness-105 active:scale-[0.99] disabled:opacity-70 focus-visible:ring-2 focus-visible:ring-[var(--color-fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-elev)]"
                >
                  {status.loading ? (
                    <>
                      <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden />
                      {t("contact.sending")}
                    </>
                  ) : (
                    <>
                      {t("contact.send")}
                      <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" strokeWidth={2} aria-hidden />
                    </>
                  )}
                </button>
                {status.error ? (
                  <p role="alert" className="text-center text-[14px] text-rose-600">
                    {status.error}
                  </p>
                ) : (
                  <p className="text-center text-[12.5px] text-[var(--color-fg-subtle)]">
                    <span aria-hidden className="text-[var(--color-accent)]">*</span> {t("formV2.required")}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
