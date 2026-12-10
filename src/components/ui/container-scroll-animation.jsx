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
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const scaleDimensions = () => (isMobile ? [0.7, 0.9] : [1.05, 1]);

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div className={`relative flex items-center justify-center p-2 md:p-20 ${fit ? "h-[52rem] md:h-[68rem]" : "h-[60rem] md:h-[80rem]"}`} ref={containerRef}>
      <div className="relative w-full py-10 md:py-40" style={{ perspective: "1000px" }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale} fit={fit}>
          {children}
        </Card>
      </div>
    </div>
  );
};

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
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
      }}
      className={`mx-auto -mt-12 w-full max-w-5xl rounded-[30px] border-4 border-[#6C6C6C] bg-[#222222] p-2 shadow-2xl md:p-6 ${fit ? "" : "h-[30rem] md:h-[40rem]"}`}
    >
      <div className={`w-full overflow-hidden rounded-2xl md:rounded-2xl ${fit ? "" : "h-full bg-gray-100 md:p-4 dark:bg-zinc-900"}`}>{children}</div>
    </motion.div>
  );
};
