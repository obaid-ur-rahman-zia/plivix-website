"use client";
import gsap from "gsap";
import React, { useEffect, useRef } from "react";
import "./servicePinScroll.css";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import dynamic from "next/dynamic";
import { serviceData } from "./data";
import Button from "../common/Button";

const Scene = dynamic(() => import("../ui/image-ripple"), {
  loading: () => (
    <div
      role="status"
      classNameName="flex h-screen w-full items-center justify-center"
    >
      <svg
        aria-hidden="true"
        classNameName="size-8 animate-spin fill-blue-600 text-gray-200 dark:text-gray-600"
        viewBox="0 0 100 101"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
          fill="currentColor"
        />
        <path
          d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
          fill="currentFill"
        />
      </svg>
      <span classNameName="sr-only">Loading...</span>
    </div>
  ),
});

const ServicePinScroll = () => {
  const galleryRef = useRef(null);
  const rightRef = useRef(null);
  const container = useRef(null);

  useEffect(() => {
    const details = gsap.utils.toArray(
      ".desktopContentSection:not(:first-child)"
    );
    const photos = gsap.utils.toArray(".desktopPhoto:not(:first-child)");

    gsap.set(photos, { yPercent: 101 });

    const allPhotos = gsap.utils.toArray(".desktopPhoto");

    // create
    let mm = gsap.matchMedia();

    // add a media query. When it matches, the associated function will run
    mm.add("(min-width: 600px)", () => {
      // this setup code only runs when viewport is at least 600px wide
      console.log("desktop");

      ScrollTrigger.create({
        trigger: ".gallery",
        start: "top top",
        end: "bottom bottom",
        pin: ".right",
      });

      //create scrolltrigger for each details section
      //trigger photo animation when headline of each details section
      //reaches 80% of window height
      details.forEach((detail, index) => {
        let headline = detail.querySelector("h1");
        let animation = gsap.timeline().to(photos[index], { yPercent: 0, duration: 1, opacity: 1 }).set(allPhotos[index], { autoAlpha: 0, opacity: 0 });
        
        ScrollTrigger.create({
          trigger: headline,
          start: "top 80%",
          end: "top 50%",
          duration: 2,
          animation: animation,
          scrub: 2,
          markers: false,
        });
      });

      return () => {
        // optional
        // custom cleanup code here (runs when it STOPS matching)
        console.log("mobile");
      };
    });

    mm.add("(max-width: 599px)", () => {
      const pinSection = document.querySelector(".mobileContent");
      const scrollContainer = document.querySelector(".mobile-cards-container");

      if (!pinSection || !scrollContainer) return;

      // Get required scroll amount
      const scrollWidth = scrollContainer.scrollWidth;
      const viewportWidth = scrollContainer.clientWidth;
      // const scrollDistance = scrollWidth - viewportWidth;
      const scrollDistance = scrollWidth;

      // Make sure parent has enough vertical space
      const totalScroll = scrollDistance + window.innerHeight;
      const wrapper = pinSection.parentElement;

      wrapper.style.position = "relative";
      wrapper.style.height = `${totalScroll}px`;

      ScrollTrigger.create({
        trigger: pinSection,
        start: "top top",
        end: () => `+=${scrollDistance}`,
        scrub: true,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          scrollContainer.scrollLeft = self.progress * scrollDistance;
        },
      });
    });
  }, []);

  return (
    <>
      <div className="gallery !overflow-x-hidden">
        <div className="left">
          <div className="desktopContent">
            {serviceData.map((service) => (
              <div className="desktopContentSection gap-4" key={service.id}>
                <h1 className="!text-6xl !font-primary leading-[1.3em]">
                  {service.title}
                </h1>
                <p className="!text-2xl">{service.description}</p>
                <div className="mt-3">
                  <Button variant="solid" link={'/contact'}>Get your quote</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="right">
          <h1 className="!font-primary text-3xl md:hidden self-start pl-6"><span className="text-primary !font-primary">Plivix</span> Services</h1>
          <div className="mobileContent md:!hidden relative !overflow-hidden h-screen">
            <div className="mobile-cards-container flex flex-row w-max h-full flex-1 gap-5 overflow-hidden scroll-auto ">
              {serviceData.map((service) => (
                <div
                  className="desktopContentSection  min-w-full my-10 !min-h-fit shadow-sm bg-primary/5 rounded-2xl px-5 py-10 gap-4"
                  key={service.id}
                >
                  <img src={service.imageSrc} alt={service.title} className="rounded-2xl shadow-md" />
                  <h1 className="!text-2xl !font-primary leading-[1.3em]">
                    {service.title}
                  </h1>
                  <p className="!text-sm">{service.description}</p>
                  <div className="mt-3">
                    <Button variant="solid" link={"/contact"}>Hire Now</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="desktopPhotos shadow-lg">
            {serviceData.map((service) => (
              <div key={service.id} className="desktopPhoto">
                <img src={service.imageSrc} alt={service.title} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ServicePinScroll;
