"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const options = {

  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  // Higher lerp = catches up faster: smooth but not floaty.
  lerp: 0.13,
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
};

const NAV_OFFSET = -96; // keep sections clear of the floating nav

function ScrollToTopOnRoute() {
  const pathname = usePathname();
  const lenis = useLenis();

  // Same-page section links ("/#work" while on "/"): glide there with Lenis
  // instead of letting the router jump. Capture phase: this runs before
  // next/link's own click handler, which then sees defaultPrevented and
  // leaves the scroll to us (in the bubble phase Link would jump first).
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
      if (url.hash && !target) return;
      e.preventDefault();
      if (lenis) {
        // a link inside the open mobile menu: scrolling is paused there, resume it first
        if (lenis.isStopped) {
          lenis.start();
          document.documentElement.style.overflow = "";
        }
        lenis.scrollTo(target || 0, { offset: target ? NAV_OFFSET : 0, immediate: reduce, force: true });
      }
      else (target || document.body).scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", url.hash || url.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lenis]);

  useEffect(() => {
    // arriving from another page at "/#section": go to the section, not the top
    const hash = window.location.hash;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      const go = () => (lenis ? lenis.scrollTo(target, { offset: NAV_OFFSET, immediate: true }) : target.scrollIntoView());
      requestAnimationFrame(go);
      return;
    }
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, lenis]);

  return null;
}

export default function SmoothScroll({ children }) {
  return (
    <ReactLenis root options={options}>
      <ScrollToTopOnRoute />
      {children}
    </ReactLenis>
  );
}
