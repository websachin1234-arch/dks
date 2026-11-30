"use client";
import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import QuoteForm from "./QuoteForm";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

const Upholstery = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: `(min-width: 1024px) and ${MOTION_OK}`,
          isMobile: `(max-width: 1023px) and ${MOTION_OK}`,
        },
        (ctx) => {
          const { isDesktop } = ctx.conditions;
          const clear = "transform,opacity";

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          tl.fromTo(
            "[data-up-badge]",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, clearProps: clear },
          )
            .fromTo(
              "[data-up-title]",
              { y: isDesktop ? 44 : 28, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.9, clearProps: clear },
              "-=0.35",
            )
            .fromTo(
              "[data-up-copy]",
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, clearProps: clear },
              "-=0.55",
            )
            .fromTo(
              "[data-up-cta]",
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, clearProps: clear },
              "-=0.45",
            )
            .fromTo(
              "[data-up-visual]",
              isDesktop
                ? { x: 70, opacity: 0, scale: 0.96 }
                : { y: 40, opacity: 0, scale: 0.97 },
              {
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1.1,
                clearProps: "transform,opacity",
              },
              0.35,
            )
            // Loop arrow: gets "drawn" from its tail towards the button
            .fromTo(
              "[data-up-arrow]",
              { clipPath: "inset(0% 0% 0% 100%)", opacity: 0 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 1,
                ease: "power2.inOut",
                clearProps: "clipPath,opacity",
              },
              "-=0.2",
            )
            // Orange star circle: pops in (no clearProps, it keeps floating)
            .fromTo(
              "[data-up-star]",
              { scale: 0, rotation: -90, opacity: 0 },
              {
                scale: 1,
                rotation: 0,
                opacity: 1,
                duration: 0.9,
                ease: "back.out(2)",
              },
              0.7,
            )
            // Outline sparkles fade in
            .fromTo(
              "[data-up-sparkle]",
              { opacity: 0 },
              { opacity: 1, duration: 0.8, stagger: 0.15 },
              0.9,
            );

          // Idle loops (use different properties than the entrances so they never fight)
          gsap.to("[data-up-arrow]", {
            x: -10,
            duration: 1,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: 2.2,
          });

          gsap.to("[data-up-star]", {
            y: -10,
            duration: 2.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: 1.8,
          });

          gsap.to("[data-up-sparkle]", {
            scale: 1.15,
            rotation: 15,
            duration: 1.8,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            stagger: 0.5,
            delay: 1.5,
          });

          if (isDesktop) {
            gsap.to("[data-up-visual]", {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          }
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    // --qf-overlap = how far the quote form sits over the hero.
    // The hero adds the same amount of bottom padding, so the overlap
    // never covers hero content. Figma value (116px) is reached at xl.
    <div className="[--qf-overlap:32px] sm:[--qf-overlap:40px] lg:[--qf-overlap:96px] xl:[--qf-overlap:116px]">
      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-custom-white px-4 pb-[calc(var(--qf-overlap)+32px)] xl:min-h-215.25"
      >
        {/* Background image (10% opacity, same crop as Figma) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[-6.41%] h-[119.65%] bg-cover bg-center bg-no-repeat opacity-10"
          style={{ backgroundImage: "url(/assets/images/png/hero-bg.png)" }}
        />
        {/* Soft blurred glow at the bottom */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-[11.18%] top-[48%] h-[63.5%] w-[80.55%] bg-soft-ivory blur-[62px]"
        />

        {/* Thin arc lines, pinned to the top-right edge like Figma */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-130 right-[-914.21px] hidden size-240 md:block"
        >
          <div className="-scale-y-100 rotate-180">
            <div className="relative size-240">
              <Image
                src="/assets/images/svg/hero-arc.svg"
                alt=""
                fill
                className="max-w-none"
              />
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute -top-124 right-[-826.21px] hidden size-240 md:block"
        >
          <div className="-scale-y-100 rotate-180">
            <div className="relative size-240">
              <Image
                src="/assets/images/svg/hero-arc.svg"
                alt=""
                fill
                className="max-w-none"
              />
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute -top-177.25 right-[-980.2px] hidden size-[1203.206px] items-center justify-center md:flex"
        >
          <div className="-scale-y-100 rotate-[-162.59deg]">
            <div className="relative size-240">
              <Image
                src="/assets/images/svg/hero-arc-2.svg"
                alt=""
                fill
                className="max-w-none"
              />
            </div>
          </div>
        </div>

        <div className="relative flex flex-col lg:flex-row items-center lg:items-start max-w-285 mx-auto gap-10 lg:gap-12 xl:gap-55.25">
          {/* Outline sparkles: only where there is free space left of the text */}
          <div
            data-up-sparkle
            aria-hidden
            className="pointer-events-none absolute top-40 -left-26.75 hidden size-15.5 min-[1400px]:block"
          >
            <Image
              src="/assets/images/svg/hero-sparkle-lg.svg"
              alt=""
              width="62"
              height="62"
            />
          </div>
          <div
            data-up-sparkle
            aria-hidden
            className="pointer-events-none absolute top-50.25 -left-15.75 hidden size-8.75 min-[1400px]:block"
          >
            <Image
              src="/assets/images/svg/hero-sparkle-sm.svg"
              alt=""
              width="35"
              height="35"
            />
          </div>

          <div className="pt-28 sm:pt-36 lg:pt-40 xl:pt-50.25 w-full lg:w-auto">
            <div className="relative max-w-137.5 lg:max-w-107.75 flex flex-col lg:items-start items-center mx-auto lg:mx-0 text-center lg:text-left">
             
              <div
                data-up-star
                aria-hidden
                className="pointer-events-none absolute top-0 left-[calc(100%+37px)] hidden xl:block"
              >
                <Image
                  src="/assets/images/svg/hero-star-circle.svg"
                  alt=""
                  width="62"
                  height="62"
                />
              </div>

              <div className="max-w-48.5 w-full  flex flex-col gap-1.5 items-center lg:items-start">
                <p
                  data-up-badge
                  className="text-base font-medium leading-120 text-rich-black"
                >
                  Highly Rated on Google
                </p>
                <Image
                  src={"/assets/images/svg/google.svg"}
                  width="194"
                  height="32"
                  alt="google"
                  className="w-36 sm:w-48.5 h-auto"
                />
              </div>

              <h1
                data-up-title
                className="text-3xl sm:text-4xl xl:text-5xl font-semibold leading-121 mt-4"
              >
                <span className="text-custom-green">Upholstery Services </span>
                Trusted Across Singapore
              </h1>

              <p
                data-up-copy
                className="text-sm sm:text-base font-normal leading-163 mt-4 max-w-107.25 mx-auto lg:mx-0 text-dark-gray"
              >
                Complete upholstery solutions for homes and businesses sofas,
                cushions, built ins, headboards, and more.
              </p>

              <div data-up-cta className="relative w-full lg:w-fit">
                <button
                  onClick={() =>
                    window.open(
                      `https://wa.me/918020903050?text=${encodeURIComponent(
                        "Hi, I'm interested in your upholstery services",
                      )}`,
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                  className="relative flex gap-2.5 items-center justify-center w-full sm:w-auto mt-7.5 overflow-hidden active:scale-80 group bg-custom-green py-3 px-7 rounded-full text-white leading-160 border border-transparent transition-all duration-500 hover:border-[#B7F5D5] hover:shadow-[0_0_0_3px_rgba(183,245,213,0.12),0_8px_30px_rgba(0,0,0,0.12)] cursor-pointer mx-auto lg:mx-0"
                >
                  <span className="relative z-10 flex items-center gap-2.5 transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
                    <Image
                      src={"/assets/images/svg/whatsapp.svg"}
                      width="24"
                      height="24"
                      alt=""
                    />
                    WhatsApp Us Now
                  </span>

                  <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(190,255,220,0.4),transparent_75%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>

                  <span className="absolute inset-y-0 left-[-80%] w-1/2 skew-x-[-25deg] bg-linear-to-r from-transparent via-white/30 to-transparent group-hover:left-[140%] transition-all duration-1000 ease-in-out"></span>
                </button>

                {/* Hand-drawn loop arrow pointing back at the button (lg+) */}
                <div
                  data-up-arrow
                  aria-hidden
                  className="pointer-events-none absolute -top-8.5 left-[calc(100%+13px)] hidden h-[189.318px] w-[194.325px] items-center justify-center lg:flex"
                >
                  <div className="-scale-y-100 flex-none rotate-[142.76deg]">
                    <div className="relative h-[123.785px] w-37.5">
                      <div className="absolute inset-[-1.62%_-9.82%_-1.62%_-1.33%]">
                        <Image
                          src="/assets/images/svg/hero-arrow.svg"
                          alt=""
                          fill
                          className="max-w-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* lg:pt-25.75 = 103px, the image's top offset in Figma */}
          <div
            data-up-visual
            className="lg:pt-25.75 w-full max-w-sm sm:max-w-md lg:max-w-119.75 shrink-0"
          >
            <Image
              src="/assets/images/png/before-after.png"
              alt="before after"
              width="479"
              height="610"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      <div className="px-4 w-full">
        <QuoteForm />
      </div>
    </div>
  );
};

export default Upholstery;
