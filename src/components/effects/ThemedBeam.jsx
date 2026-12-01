"use client";

import { useEffect, useState } from "react";
import { BorderBeam } from "border-beam";
import { useTheme } from "@/components/theme/ThemeProvider";

/**
 * Border beam (border-beam, libraries.dev) tuned to the site's light or dark
 * theme. Rotating beams ignore reduced motion on their own, so they are
 * switched off for people who ask for less motion.
 */
export default function ThemedBeam({ children, active = true, ...props }) {
  const { resolved } = useTheme();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = (e) => setReduced(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <BorderBeam theme={resolved === "light" ? "light" : "dark"} active={active && !reduced} {...props}>
      {children}
    </BorderBeam>
  );
}
