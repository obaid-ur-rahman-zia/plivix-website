
import Image from "next/image";
import React from "react";
import Button from "./common/Button";

const BLUR_PLACEHOLDER =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjY2JkNWUxIi8+PC9zdmc+";

const Hero = () => {
  return (
    <section
      className="flex w-full rounded-t-4xl z-0 h-[calc(100vh-80px)] md:h-[120vh] relative"
      role="banner"
      aria-label="Plivix Technologies Hero Section"
    >
      {/* Background image via CSS for simplicity; swap to <Image> if you need optimized loading */}
      <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center -z-10" />

      <div className="min-w-[45%] relative flex flex-col justify-center pl-4 md:pl-12 z-0">
        <h1 className="text-3xl md:text-7xl tracking-wider font-bold !font-secondary uppercase md:leading-[4.5rem] text-shadow-2xs text-black mb-6">
          Empowering <br />
          <span className="text-5xl md:text-8xl md:ml-20 font-thin text-[#063859] !font-primary">
            businesses,
          </span>{" "}
          <br />
          with plivix{" "}
          <span className="text-primary font-thin text-5xl md:text-8xl md:ml-60 !font-primary">
            solutions
          </span>
        </h1>
        <p className="text-lg md:self-end md:text-end text-dark-blue mb-8 max-w-md">
          Software that runs your business. Plivix Technologies builds ERP,
          web, mobile and AI software for growing companies in Bangladesh,
          Pakistan and abroad. One senior team, one fixed price.
        </p>

        <div className="flex space-x-4 md:justify-end">
          <Button variant="solid" link={'/contact'}>Contact Us</Button>
          <Button variant="glass" link={"/services"}>Explore Services</Button>
        </div>

        {/* Decorative 3D Element (critical-ish, kept priority) */}
        <div className="absolute z-40 -bottom-20 md:bottom-20 -left-10 md:-left-20 w-32 h-32 md:w-[384px] md:h-[384px]">
          <Image
            src="/images/hero-3d.png"
            alt="Plivix 3D Branding Graphic"
            width={384}
            height={384}
            className="object-contain"
            priority
            sizes="(max-width: 768px) 200px, 384px"
            placeholder="blur"
            blurDataURL={BLUR_PLACEHOLDER}
          />
        </div>
      </div>

      {/* 3D Graphics on the Right */}
      <aside className="absolute -top-40 md:top-0 hidden md:block h-screen -right-[155%] md:h-full md:right-0 w-[800px] md:w-[70%] md:static">
        <div className="relative z-0 h-full w-full ">
          <Image
            src="/images/hero-3d-boxes-1.png"
            alt="Floating 3D boxes"
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 400px, 800px"
            priority={false}
            placeholder="blur"
            blurDataURL={BLUR_PLACEHOLDER}
          />
          <div className="absolute -bottom-[270px] z-20 md:-bottom-[200px] md:right-0 w-72 h-72 md:w-96 md:h-96">
            <Image
              src="/images/hero-3d-box.png"
              alt="Rotating 3D box element"
              width={384}
              height={384}
              className="object-contain"
              sizes="(max-width: 1024px) 200px, 384px"
              priority={false}
              placeholder="blur"
              blurDataURL={BLUR_PLACEHOLDER}
            />
          </div>
        </div>
      </aside>
    </section>
  );
};

export default Hero;
