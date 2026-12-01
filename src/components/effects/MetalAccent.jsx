"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/components/theme/ThemeProvider";

// Liquid metal (metal-fx, libraries.dev) for the one accent word in a headline.
const MetalText = dynamic(() => import("metal-fx").then((m) => m.MetalText), { ssr: false });

/**
 * Renders `children` (a string) as liquid-metal text that matches the
 * surrounding headline's font, size and colour. Until the metal is ready,
 * and on the server, the plain word is shown in the same spot.
 */
export default function MetalAccent({ children, className = "" }) {
  const probeRef = useRef(null);
  const [font, setFont] = useState(null);
  const [color, setColor] = useState(null);
  const { resolved: theme } = useTheme();

  useEffect(() => {
    const el = probeRef.current;
    if (!el) return;
    const measure = () => {
      const cs = getComputedStyle(el);
      setFont(`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight} ${cs.fontFamily}`);
      setColor(cs.color);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el.parentElement || el);
    document.fonts?.ready?.then(measure);
    return () => ro.disconnect();
  }, [theme]);

  return (
    <span className={`relative inline-block ${className}`}>
      {/* Probe: inherits the headline's typography; also the fallback text. */}
      <span ref={probeRef} className={font ? "sr-only" : ""}>
        {children}
      </span>
      {font && color && (
        <span aria-hidden>
          <MetalText font={font} color={color} theme={theme === "light" ? "light" : "dark"} strength={0.9}>
            {children}
          </MetalText>
        </span>
      )}
    </span>
  );
}
