"use client";
import React, { useEffect } from "react";
import "./homePageServiceSection.css";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../common/Button";

gsap.registerPlugin(ScrollTrigger);


const HomePageServiceSection = () => {
  useEffect(() => {

    const scrollTriggerSettings = {
      trigger: ".main",
      start: "top 25%",
      toggleActions: "play reverse play reverse",
    };

    const leftXValues = [-800, -900, -400];
    const rightXValues = [800, 900, 400];
    const leftRotationValues = [-30, -20, -35];
    const rightRotationValues = [30, 20, 35];
    const yValues = [100, -150, -400];

    gsap.utils.toArray(".row").forEach((row, index) => {
      const cardLeft = row.querySelector(".card-left");
      const cardRight = row.querySelector(".card-right");

      gsap.to(cardLeft, {
        x: leftXValues[index],
        scrollTrigger: {
          trigger: ".main",
          start: "top center",
          end: "150% bottom",
          // markers: true,
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;

            cardLeft.style.transform = `translateX(${
              progress * leftXValues[index]
            }px) translateY(${progress * yValues[index]}px) rotate(${
              progress * leftRotationValues[index]
            }deg)`;

            cardRight.style.transform = `translateX(${
              progress * rightXValues[index]
            }px) translateY(${progress * yValues[index]}px) rotate(${
              progress * rightRotationValues[index]
            }deg)`;
          },
        },
      });
    });

    gsap.to(".logo", {
      scale: 1,
      duration: 0.5,
      ease: "power1.inOut",
      scrollTrigger: scrollTriggerSettings,
    });

    gsap.to(".line p", {
      y: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: "power1.inOut",
      scrollTrigger: scrollTriggerSettings,
    });

    gsap.to("button", {
      y: 0,
      opacity: 1,
      delay: 0.25,
      duration: 0.5,
      ease: "power1.inOut",
      scrollTrigger: scrollTriggerSettings,
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const generateRows = () => {
    const rows = [];

    for (let i = 1; i <= 3; i++) {
      rows.push(
        <div className="row" key={i}>
          <div className="card card-left">
            <img src={`/images/3d-img-white-${2 * i - 1}.png`} alt="" />
            {/* <img src={`/images/img-1.jpg`} alt="" /> */}
          </div>
          <div className="card card-right">
            <img src={`/images/3d-img-white-${2 * i}.png`} alt="" />
            {/* <img src={`/images/img-1.jpg`} alt="" /> */}
          </div>
        </div>
      );
    }

    return rows;
  };

  return (
    <>
      {/* <section className="hero">
          <div className="img">
            <img src="/images/hero-3d.png" alt="" />
          </div>
        </section> */}
      <section className="section main overflow-hidden ">
        <div className="main-content">
          <div className="logo flex items-center justify-center p-6 pr-10 bg-white">
            <img src="/images/logo/logo-transparent-1.png" alt="" />
          </div>

          <div className="copy">
            <div className="line">
              <p>
                Turn your vision into digital reality.
              </p>
            </div>
            <div className="line">
              <p>
                From bold branding to breakthrough apps, we build it all.
              </p>
            </div>
            <div className="line">
              <p>
                Plivix Technologies — where innovation meets execution.
              </p>
            </div>
          </div>

          <div className="btn">
            <Button link={'/contact'}>Get Quote Now</Button>
          </div>
        </div>

        {generateRows()}
      </section>
    </>
  );
};

export default HomePageServiceSection;
