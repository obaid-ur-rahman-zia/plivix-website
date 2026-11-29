"use client";
import React, { useRef } from "react";
import "./magic-section.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const MagicSection = () => {
  const magicContainerRef = useRef(null);
  const stickyRef = useRef(null);
  const handContainerRef = useRef(null);
  const handRef = useRef(null);
  const handImageRef = useRef(null);
  const introRef = useRef(null);
  const h1ElementRef = useRef(null);
  const introCopyRef = useRef(null);
  const websiteContentRef = useRef(null);

  const introHeaders = [
    "<span>time to</span> be with plivix",
    "<span>time to</span> be playful",
    "<span>time to</span> design the future",
    "<span>time to</span> automate with ai",
    "<span>time to</span> grow with plivix erp",
  ];

  useGSAP(
    () => {
      let currentCycle = 0;
      let imageRevealed = false;

      const updateHeaderText = () => {
        if (h1ElementRef.current) {
          h1ElementRef.current.innerHTML =
            introHeaders[Math.min(currentCycle, introHeaders.length - 1)];
        }
      };

      const pinnedHeight = window.innerHeight * 8;

      ScrollTrigger.create({
        trigger: stickyRef.current,
        start: "top top",
        end: `+=${pinnedHeight}`,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          const progress = self.progress;

          const rotationProgress = Math.min((progress * 8) / 5, 1);
          const totalRotation = rotationProgress * 1800 - 90;
          const rotationInCycle = ((totalRotation + 90) % 360) - 90;

          gsap.set(handContainerRef.current, { rotationZ: rotationInCycle });

          const newCycle = Math.floor((totalRotation + 90) / 360);

          if (
            newCycle !== currentCycle &&
            newCycle >= 0 &&
            newCycle < introHeaders.length
          ) {
            currentCycle = newCycle;
            updateHeaderText();

            if (newCycle === 3 && !imageRevealed) {
              gsap.to(handImageRef.current, { opacity: 1, duration: 0.3 });

              gsap.to(introCopyRef.current.querySelectorAll("p"), {
                x: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.1,
              });

              imageRevealed = true;
            } else if (newCycle !== 3 && imageRevealed) {
              gsap.to(handImageRef.current, { opacity: 0, duration: 0.3 });

              gsap.to(introCopyRef.current.querySelectorAll("p"), {
                x: 20,
                opacity: 0,
                duration: 0.5,
                stagger: 0.1,
              });

              imageRevealed = false;
            }
          }

          if (progress <= 6 / 8) {
            const animationProgress = Math.max(0, (progress - 5 / 8) / (1 / 8));
            const newHeight = gsap.utils.interpolate(
              52.75,
              100,
              animationProgress
            );

            const newOpacity = gsap.utils.interpolate(1, 0, animationProgress);
            gsap.set(handRef.current, { height: `${newHeight}%` });
            gsap.set(introRef.current, { opacity: 1 });
            gsap.set(h1ElementRef.current.querySelector("span"), {
              opacity: newOpacity,
            });
          } else {
            gsap.set(introRef.current, { opacity: 0 });
          }

          if (progress <= 7 / 8) {
            const scaleProgress = Math.max(0, (progress - 6 / 8) / (1 / 8));
            const newScale = gsap.utils.interpolate(1, 20, scaleProgress);

            gsap.set(handRef.current, { scale: newScale });
          }

          if (progress <= 7.5 / 8) {
            const opacityProgress = Math.max(0, (progress - 7 / 8) / (0.5 / 8));
            const newOpacity = gsap.utils.interpolate(1, 0, opacityProgress);
            gsap.set(handRef.current, { opacity: newOpacity });
          }

          if (progress > 7.5 / 8) {
            const revealProgress = (progress - 7.5 / 8) / (0.5 / 8);
            const newOpacity = gsap.utils.interpolate(0, 1, revealProgress);
            gsap.set(websiteContentRef.current, { opacity: newOpacity });
          } else {
            gsap.set(websiteContentRef.current, { opacity: 0 });
          }
        },
      });

      updateHeaderText();

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: magicContainerRef }
  );

  return (
    <div className="magic-body !overflow-hidden">
      <div className="magic-container" ref={magicContainerRef}>
        <section className="magic-sticky magic-section" ref={stickyRef}>
          <div className="hand-container" ref={handContainerRef}>
            <div className="hand" ref={handRef}>
              <img
                className="magic-img"
                src="/images/logo/logo-horizontal.png"
                alt=""
                ref={handImageRef}
              />
            </div>
          </div>

          <div className="intro" ref={introRef}>
            <h1 className="magic-h1" ref={h1ElementRef}>
              <span className="!font-primary">time to</span> be brave
            </h1>
            <div ref={introCopyRef}>
              <p className="magic-p mb-4">
                <strong>Plivix Technologies</strong> is an innovative IT company
                dedicated to empowering businesses with cutting‑edge{" "}
                <em>web, mobile, and 3D digital‑experience</em> solutions. We
                combine strategic insight with modern design to craft products
                that elevate your brand identity and drive growth.
              </p>

              <p className="magic-p">
                From custom software and AI systems (automation, machine
                learning and data science) to our own ERP for real estate,
                hospitals, manufacturing, CRM, schools and monitoring, <strong>Plivix</strong>{" "} delivers
                software that runs your business, built by one senior team
                for one fixed price.
              </p>
            </div>
          </div>

          <div className="website-content" ref={websiteContentRef}>
            <h1 className="magic-h1 !font-primary">Plivix</h1>
            <p className="!font-primary md:!text-5xl">Technologies</p>
            <p className="mt-4 font-bold">Ready to elevate your brand</p>
          </div>
        </section>

        {/* <section className="magic-about magic-section">
        <p className="magic-p">(your next section goes here)</p>
      </section> */}
      </div>
    </div>
  );
};

export default MagicSection;
