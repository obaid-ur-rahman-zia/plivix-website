"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { getSocialLinkEntries } from "@/lib/siteSocials";
import { CtaPair, Eyebrow, revealIn, scaleUp, SECTION_X, WRAP } from "../ui";

gsap.registerPlugin(useGSAP);

/**
 * The team page. The first member (lowest order in the CMS) is the founder
 * and gets a large card that grows into place; everyone else sits in a
 * photo grid. Photos start slightly desaturated and come to full colour on
 * hover. Data comes from the CMS `team` table (Team in the admin).
 */

function initials(name = "") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function Photo({ m, eager = false, className = "" }) {
  const src = m.image_url || m.thumbnail_url;
  return (
    <div className={`relative overflow-hidden bg-[var(--color-bg-soft)] ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={m.name}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover grayscale-[35%] transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
        />
      ) : (
        <span aria-hidden className="absolute inset-0 grid place-items-center text-[clamp(32px,5vw,64px)] font-semibold tracking-[-0.04em] text-[var(--color-fg-subtle)]">
          {initials(m.name)}
        </span>
      )}
    </div>
  );
}

function Socials({ socials, className = "" }) {
  const links = getSocialLinkEntries(socials);
  if (!links.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {links.map((l) => (
        <li key={l.key}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--color-line)] px-3 py-1 text-[12px] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-fg)]"
          >
            {l.label}
            <ArrowUpRight className="h-3 w-3" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function TeamPage({ team = [] }) {
  const { t, locale } = useI18n();
  const root = useRef(null);
  const lead = useRef(null);
  const [founder, ...rest] = team;

  useGSAP(
    () => {
      revealIn(root.current);
      scaleUp(lead.current, { from: 0.9 });
    },
    { scope: root, dependencies: [locale, team.length] }
  );

  return (
    <div ref={root} className="pt-[clamp(112px,14vw,168px)]">
      {/* ---------------- heading ---------------- */}
      <section className={SECTION_X}>
        <div className={`${WRAP} grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end`}>
          <div>
            <div data-reveal className="flex items-center gap-3">
              <Eyebrow>{t("teamPage.eyebrow")}</Eyebrow>
              <span className="font-mono text-[11px] text-[var(--color-accent)]">
                {String(team.length).padStart(2, "0")} {t("teamPage.people")}
              </span>
            </div>
            <h1 className="mt-5 text-[clamp(44px,7.4vw,108px)] font-semibold leading-[0.95] tracking-[-0.05em]">
              <span data-reveal className="block">{t("teamPage.title1")}</span>
              <span data-reveal className="block text-[var(--color-accent-ink,var(--color-accent))]">{t("teamPage.title2")}</span>
            </h1>
          </div>
          <p data-reveal className="max-w-[440px] text-[16px] leading-relaxed text-[var(--color-fg-muted)] md:justify-self-end">
            {t("teamPage.lead")}
          </p>
        </div>
      </section>

      {/* ---------------- founder ---------------- */}
      {founder ? (
        <section className={`${SECTION_X} mt-[clamp(48px,7vw,96px)]`}>
          <article
            ref={lead}
            className={`group ${WRAP} grid overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-bg-elev)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}
            style={{ willChange: "transform" }}
          >
            <Photo m={founder} eager className="aspect-[4/5] md:aspect-auto md:min-h-[520px]" />
            <div className="flex flex-col justify-between gap-10 p-[clamp(24px,4vw,56px)]">
              <div data-inner className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-[var(--color-accent)] px-3 py-1 text-[12px] font-medium text-[var(--color-on-accent,#140f30)]">
                  {t("teamPage.founder")}
                </span>
                <span className="font-mono text-[11px] text-[var(--color-fg-subtle)]">01</span>
              </div>
              <div>
                <h2 data-inner dir="auto" className="text-[clamp(34px,4.6vw,68px)] font-semibold leading-[0.98] tracking-[-0.045em]">
                  {founder.name}
                </h2>
                <p data-inner dir="auto" className="mt-3 text-[clamp(16px,1.4vw,20px)] text-[var(--color-fg)]">
                  {founder.role}
                </p>
                {founder.bio ? (
                  <p data-inner dir="auto" className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-[var(--color-fg-muted)]">
                    {founder.bio}
                  </p>
                ) : null}
                <div data-inner>
                  <Socials socials={founder.socials} className="mt-6" />
                </div>
              </div>
            </div>
          </article>
        </section>
      ) : null}

      {/* ---------------- everyone else ---------------- */}
      {rest.length ? (
        <section className={`${SECTION_X} mt-[clamp(40px,6vw,80px)]`}>
          <ul className={`${WRAP} grid grid-cols-2 gap-x-[clamp(12px,2vw,24px)] gap-y-[clamp(28px,4vw,48px)] md:grid-cols-3 lg:grid-cols-4`}>
            {rest.map((m, i) => (
              <li key={m.id || m.name} data-reveal className="group">
                <Photo m={m} className="aspect-[4/5] rounded-[22px]" />
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 dir="auto" className="text-[clamp(17px,1.5vw,21px)] font-semibold leading-tight tracking-[-0.02em]">
                      {m.name}
                    </h3>
                    <p dir="auto" className="mt-1 text-[14px] text-[var(--color-fg-muted)]">
                      {m.role}
                    </p>
                  </div>
                  <span className="pt-1 font-mono text-[11px] text-[var(--color-fg-subtle)]">{String(i + 2).padStart(2, "0")}</span>
                </div>
                <Socials socials={m.socials} className="mt-3" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* ---------------- join ---------------- */}
      <section className={`${SECTION_X} py-[clamp(72px,10vw,140px)]`}>
        <div
          data-reveal
          className={`${WRAP} flex flex-col gap-8 rounded-[28px] bg-[#140f30] p-[clamp(28px,5vw,64px)] text-white md:flex-row md:items-end md:justify-between`}
        >
          <div>
            <h2 className="text-[clamp(30px,4vw,56px)] font-semibold leading-[1] tracking-[-0.04em]">{t("teamPage.joinTitle")}</h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-white/65">{t("teamPage.joinLead")}</p>
          </div>
          <CtaPair href="/#contact-form">{t("teamPage.cta")}</CtaPair>
        </div>
      </section>
    </div>
  );
}
