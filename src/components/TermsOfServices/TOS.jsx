"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { tosData, tosPageCopy } from "@/utils/helper";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const renderText = (text, highlight) => {
  if (!highlight || !text.includes(highlight)) return text;
  const [before, after] = text.split(highlight);
  return (
    <>
      {before}
      <span className="tos-highlight font-medium text-rich-black">
        {highlight}
      </span>
      {after}
    </>
  );
};

const TOS = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions;
          if (reduceMotion) return;

          const distY = isDesktop ? 40 : 24;
          const distX = isDesktop ? 24 : 14;
          const stagger = isDesktop ? 0.12 : 0.08;
          const blur = isDesktop ? "blur(8px)" : "blur(0px)";

          gsap
            .timeline({ defaults: { ease: "expo.out" }, delay: 0.1 })
            .from(".tos-hero-line", {
              yPercent: 115,
              skewY: isDesktop ? 6 : 4,
              duration: 1.2,
            })
            .from(
              ".tos-date",
              {
                y: distY * 0.6,
                opacity: 0,
                filter: blur,
                duration: 0.9,
              },
              "-=0.75",
            );

          gsap.utils.toArray(".tos-section", root.current).forEach((sec) => {
            const title = sec.querySelector(".tos-title");
            const text = sec.querySelector(".tos-text");
            const points = sec.querySelectorAll(".tos-point");
            const highlight = sec.querySelector(".tos-highlight");

            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: {
                trigger: sec,
                start: isDesktop ? "top 82%" : "top 92%",
                once: true,
              },
            });

            if (title) {
              tl.from(title, {
                clipPath: "inset(0 100% 0 0)",
                x: -distX,
                opacity: 0,
                duration: 0.9,
                ease: "expo.out",
              });
            }

            if (text) {
              tl.from(
                text,
                {
                  y: distY,
                  opacity: 0,
                  filter: blur,
                  duration: 0.85,
                },
                "-=0.55",
              );
            }

            if (points.length) {
              tl.from(
                points,
                {
                  y: distY * 0.5,
                  x: -distX,
                  opacity: 0,
                  stagger,
                  duration: 0.7,
                },
                "-=0.5",
              );
            }

            if (highlight) {
              tl.from(
                highlight,
                {
                  color: "#19ae1a",
                  duration: 1.4,
                  ease: "power2.inOut",
                },
                "-=0.3",
              );
            }
          });
        },
      );

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="w-full px-4 min-h-fit">
      <div className="container max-w-285 w-full mx-auto">
        <div className="row w-full max-w-217.5 pt-12.5 lg:pb-35 md:pb-20 pb-15">
          <div className="max-w-207.5 w-full">
            <h1 className="text-rich-black text-[clamp(28px,4vw,48px)] font-semibold leading-121">
              <span className="block overflow-hidden">
                <span className="tos-hero-line block">
                  {tosPageCopy.heading}
                </span>
              </span>
            </h1>
            <p className="tos-date mt-3 md:mt-4 text-base text-dark-gray leading-163 font-normal">
              {tosPageCopy.effectiveDate}
            </p>
          </div>

          <div className="mt-8 md:mt-12.5 flex flex-col gap-8">
            {tosData.map(({ id, title, description, points, highlight }) => (
              <div key={id} className="tos-section flex flex-col gap-3">
                <h2 className="tos-title text-lg md:text-xl font-semibold text-rich-black leading-163">
                  {title}
                </h2>

                {description && (
                  <p className="tos-text text-base font-normal text-accent-gray leading-163">
                    {renderText(description, highlight)}
                  </p>
                )}

                {points && (
                  <ul className="list-disc ps-6 space-y-2.5 text-base font-normal text-accent-gray leading-163">
                    {points.map((point) => (
                      <li key={point} className="tos-point">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TOS;
