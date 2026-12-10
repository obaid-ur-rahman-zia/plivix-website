"use client";

import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "motion/react";

/**
 * ContainerScroll (Aceternity UI), ported to JSX. `motion` is the current
 * name of framer-motion, so the API is identical.
 * A large "screen" card tilts back (rotateX) and straightens as the section
 * scrolls through the viewport, while the title lifts.
 */
export const ContainerScroll = ({ titleComponent, children, fit = false }) => {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // remount on a layout switch: each layout has its own scroll range
  return (
    <ScrollStage key={isMobile ? "m" : "d"} isMobile={isMobile} fit={fit} titleComponent={titleComponent}>
      {children}
    </ScrollStage>
  );
};

function ScrollStage({ isMobile, fit, titleComponent, children }) {
  const containerRef = useRef(null);
  // Desktop: the original Aceternity range (tilt resolves while the tall
  // section scrolls past the top). Phones: 0 when the section enters at the
  // bottom, 1 when its middle reaches the middle, so the card is flat by
  // the time it is in view (the desktop range left it tilted there).
  const { scrollYProgress } = useScroll(
    isMobile ? { target: containerRef, offset: ["start end", "center center"] } : { target: containerRef }
  );

  const rotate = useTransform(scrollYProgress, [0, 1], [isMobile ? 16 : 20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.88, 1] : [1.05, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -30 : -100]);

  return (
    <div
      className={`relative flex items-center justify-center px-2 py-8 md:p-20 ${fit ? "md:h-[68rem]" : "h-[44rem] md:h-[80rem]"}`}
      ref={containerRef}
    >
      <div className="relative w-full md:py-40" style={{ perspective: "1000px" }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale} fit={fit}>
          {children}
        </Card>
      </div>
    </div>
  );
}

export const Header = ({ translate, titleComponent }) => {
  return (
    <motion.div style={{ translateY: translate }} className="div mx-auto max-w-5xl text-center">
      {titleComponent}
    </motion.div>
  );
};

/* fit: the card takes its height from its content (a screenshot shown whole)
   instead of the fixed 30rem / 40rem screen. */
export const Card = ({ rotate, scale, children, fit = false }) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        // one shadow layer: the original six were repainted every scroll frame
        boxShadow: "0 30px 60px -28px rgba(0,0,0,0.45)",
        willChange: "transform",
      }}
      className={`mx-auto mt-8 w-full max-w-5xl rounded-[22px] border-4 border-[#6C6C6C] bg-[#222222] p-1.5 md:-mt-12 md:rounded-[30px] md:p-6 ${fit ? "" : "h-[30rem] md:h-[40rem]"}`}
    >
      <div className={`w-full overflow-hidden rounded-2xl md:rounded-2xl ${fit ? "" : "h-full bg-gray-100 md:p-4 dark:bg-zinc-900"}`}>{children}</div>
    </motion.div>
  );
};
