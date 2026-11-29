"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import React, { useEffect, useRef, useState } from "react";
import "./loader.css";
import Hero from "../Hero";
import { useLoading } from "../LoadingContext";
gsap.registerPlugin(CustomEase);

const Loader = ({ onComplete }) => {
  const { loadingProgress } = useLoading();

  const loaderRef = useRef(null);

  //     useEffect(() => {
  //     CustomEase.create("hop", "0.9, 0, 0.1, 1");

  //     const tl = gsap.timeline({
  //         delay: 0.3,
  //         defaults: {
  //             ease: "hop"
  //         }
  //     });

  //     const counts = document.querySelectorAll(".count");

  //     counts.forEach((count, index) => {
  //         const digits = count.querySelectorAll(".digit h1");

  //         tl.to(digits, {
  //             y: "-5%",
  //             duration: 1,
  //             stagger: 0.075,
  //         }, index * 1);

  //         if(index < counts.length) {
  //             tl.to(digits, {
  //                 y: "-150%",
  //                 duration: 1,
  //                 stagger: 0.075
  //             }, index * 1 + 1);
  //         }
  //     });

  //     tl.to(".spinner", {
  //         opacity: 0,
  //         duration: 0.3
  //     })

  //     tl.to(".word h1", {
  //         y: "0%",
  //         duration: 1,
  //     }, "<")

  //     tl.to(".loader-divider", {
  //         scaleY: "100%",
  //         duration: 2,
  //         onComplete: () => {
  //             gsap.to(".word h1", { opacity: 0, duration: 1, delay: 0.3 })
  //             gsap.to(".loader-divider", { opacity: 0, duration: 1, delay: 0.3 })

  //             finishLoader()

  //         }
  //     })

  // }, []);

  // ✅ Define the timeline function (paused by default)
  const startAnimation = () => {
    CustomEase.create("hop", "0.9, 0, 0.1, 1");

    const tl = gsap.timeline({
      delay: 0.3,
      defaults: {
        ease: "hop",
      },
    });

    const counts = document.querySelectorAll(".count");

    counts.forEach((count, index) => {
      const digits = count.querySelectorAll(".digit h1");

      tl.to(
        digits,
        {
          y: "-5%",
          duration: 1,
          stagger: 0.075,
        },
        index * 1
      );

      if (index < counts.length) {
        tl.to(
          digits,
          {
            y: "-150%",
            duration: 1,
            stagger: 0.075,
          },
          index * 1 + 1
        );
      }
    });

    tl.to(".spinner", {
      opacity: 0,
      duration: 0.3,
    });

    tl.to(
      ".word h1",
      {
        y: "0%",
        duration: 1,
      },
      "<"
    );

    tl.to(".loader-divider", {
      scaleY: "100%",
      duration: 2,
      onComplete: () => {
        gsap.to(".word h1", { opacity: 0, duration: 1, delay: 0.3 });
        gsap.to(".loader-divider", { opacity: 0, duration: 1, delay: 0.3 });

        finishLoader(); // 👈 call your own finish function
      },
    });
  };

  // ✅ Trigger animation when loadingProgress > 74
  useEffect(() => {
    if (Math.round(loadingProgress) > 74) {
      startAnimation();
    }
  }, [loadingProgress]);

  const finishLoader = () => {
    const tl = gsap.timeline({
      defaults: { ease: "hop" },
      onComplete: onComplete,
    });

    tl.to(".loader-divider", { scaleY: 1, duration: 0.5 })
      .to(".loader-block", { yPercent: -100, stagger: 0.2, duration: 0.6 }, "<")
      .to(".spinner", { opacity: 0, duration: 0.3 }, "-=0.3")
      .to(loaderRef.current, {
        opacity: 0,
        duration: 0.6,
        pointerEvents: "none",
      });
  };


  const [randomDigits, setRandomDigits] = useState([]);

  useEffect(() => {
    // Generate random numbers only after client mounts
    setRandomDigits([
      Math.floor(Math.random() * 4) + 1,
      Math.floor(Math.random() * 9),
      Math.floor(Math.random() * 9),
      Math.floor(Math.random() * 9),
      Math.floor(Math.random() * 5) + 4
    ]);
  }, []);

  return (
    <>
      <div className="loader !overflow-hidden" ref={loaderRef}>
        <div className="loader-overlay">
          <div className="loader-block"></div>
          <div className="loader-block"></div>
        </div>

        <div className="intro-logo">
          <div className="word" id="word-1">
            <h1 className="loader-h1">
              <span className="!font-primary !text-dark-blue pr-1">Plivix</span>
            </h1>
          </div>
          <div className="word" id="word-2">
            <h1 className="loader-h1 !text-black font-bold">Technologies</h1>
          </div>
        </div>

        <div className="loader-divider"></div>

        <div className="spinner-container">
          <div className="spinner"></div>
        </div>

        <div className="counter">
          <div className="count">
            <div className="digit">
              <h1 className="loader-h1 !font-primary">0</h1>
            </div>
            <div className="digit">
              <h1 className="loader-h1 !font-primary">
                {randomDigits[0] ?? 0}
              </h1>
            </div>
          </div>
          <div className="count">
            <div className="digit">
              <h1 className="loader-h1 !font-primary">2</h1>
            </div>
            <div className="digit">
              <h1 className="loader-h1 !font-primary">
                {randomDigits[1] ?? 0}
              </h1>
            </div>
          </div>
          <div className="count">
            <div className="digit">
              <h1 className="loader-h1 !font-primary">6</h1>
            </div>
            <div className="digit">
              <h1 className="loader-h1 !font-primary">
                {randomDigits[2] ?? 0}
              </h1>
            </div>
          </div>
          <div className="count">
            <div className="digit">
              <h1 className="loader-h1 !font-primary">8</h1>
            </div>
            <div className="digit">
              <h1 className="loader-h1 !font-primary">
                {randomDigits[3] ?? 0}
              </h1>
            </div>
          </div>
          <div className="count">
            <div className="digit">
              <h1 className="loader-h1 !font-primary">9</h1>
            </div>
            <div className="digit">
              <h1 className="loader-h1 !font-primary">
                {randomDigits[4] ?? 0}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="loader-container">
            <div className="hero-img">
                <img className='loader-img' src="/images/hero-bg.png" alt="" />
            </div>

            <div className="nav">
                <div className="logo">
                    <a className='loader-a' href="#">KindRoot</a>
                </div>
                <div className="nav-links">
                    <a className='loader-a' href="#">Rituals</a>
                    <a className='loader-a' href="#">Our Roots</a>
                    <a className='loader-a' href="#">Lookbook</a>
                    <a className='loader-a' href="#">Stories</a>
                </div>
                <div className="loader-btn">
                    <a className='loader-a' href="#">Cart Icon</a>
                </div>
            </div>

            <div className="header">
                <div className="hero-copy">
                    <div className="line">
                        <h1 className='loader-h1'><span>Rooted</span> in care,</h1>
                    </div>
                    <div className="line">
                        <h1 className='loader-h1'>growth with <span>kindness</span></h1>
                    </div>
                </div>
                <div className="line">
                    <p className='loader-p'>Skincare that stays true to nature and to you.</p>
                </div>
            </div>

            <div className="cta">
                <div className="cta-label">
                    <p className='loader-p'>View all products</p>
                </div>
                <div className="cta-icon">
                    <i>→</i>
                </div>
            </div>
        </div> */}

      {/* <Hero /> */}
    </>
  );
};

export default Loader;
