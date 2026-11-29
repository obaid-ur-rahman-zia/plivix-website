"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n } from "./I18nProvider";

/** Mobile-only bottom bar: one tap from a quote. Hidden on /contact and while the hero is on screen. */
export default function StickyCta() {
  const { t } = useI18n();
  const path = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [ctaInView, setCtaInView] = useState(false);
  useEffect(() => {
    const on = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // Step aside when the page's own call to action or the footer is on screen,
  // so the bar never covers them.
  useEffect(() => {
    const targets = document.querySelectorAll("footer, [data-hide-sticky-cta]");
    if (!targets.length) return;
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setCtaInView(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [path]);
  const show = pastHero && !ctaInView;
  if (path?.startsWith("/contact")) return null;
  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-[55] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[var(--color-nav-bg)] backdrop-blur-xl border-t border-[var(--color-line)] transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link
        href="/contact"
        className="flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] py-3.5 text-sm font-medium"
      >
        {t("sticky.talk")} <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
