"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BLOG_DATA } from "@/utils/helper";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

const articles = [
  {
    image: "/assets/images/webp/men-working.webp",
    alt: "Craftsperson working on an upholstered sofa",
  },
  {
    image: "/assets/images/webp/men-working.webp",
    alt: "Craftsperson working on an upholstered sofa",
  },
  {
    image: "/assets/images/webp/women-working.webp",
    alt: "Craftsperson restoring an upholstered chair",
  },
];

export default function Tips() {
  const sectionRef = useRef(null);
  const featuredPost = BLOG_DATA[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: `(min-width: 768px) and ${MOTION_OK}`,
          isMobile: `(max-width: 767px) and ${MOTION_OK}`,
        },
        (ctx) => {
          const { isDesktop } = ctx.conditions;
          const clear = "transform,opacity";
          const dist = isDesktop ? 50 : 28;

          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: {
                trigger: sectionRef.current,
                start: isDesktop ? "top 75%" : "top 85%",
                once: true,
              },
            })
            .from("[data-tip-title]", {
              ...(isDesktop ? { x: -50 } : { y: 30 }),
              opacity: 0,
              duration: 0.9,
              clearProps: clear,
            })
            .from(
              "[data-tip-copy]",
              {
                ...(isDesktop ? { x: 50 } : { y: 24 }),
                opacity: 0,
                duration: 0.9,
                clearProps: clear,
              },
              "<0.1",
            );

          gsap.set("[data-tip-tile]", { y: dist, opacity: 0 });

          ScrollTrigger.batch("[data-tip-tile]", {
            start: isDesktop ? "top 88%" : "top 92%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.14,
                overwrite: true,
                clearProps: clear,
              }),
          });

          gsap.from("[data-tip-cta]", {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: clear,
            scrollTrigger: {
              trigger: "[data-tip-cta]",
              start: "top 95%",
              once: true,
            },
          });
        },
      );

      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="w-full bg-white text-[#111111]">
      <div className="mx-auto flex min-h-139.5 max-w-295  flex-col pb-20 px-5 lg:pb-35">
        <div className="w-full">
          <div className="mb-12.5 flex flex-col gap-5 md:flex-row md:items-start items-center justify-between">
            <div>
              <h2
                data-tip-title
                className="max-w-112.75 font-semibold font-poppins text-[clamp(28px,4vw,48px)] text-rich-black leading-120 "
              >
                Upholstery Tips,{" "}
                <span className="text-custom-green">Care & Inspiration</span>
              </h2>
            </div>
            <p
              data-tip-copy
              className="md:max-w-106.75 max-w-112.75 text-base leading-160 font-normal text-dark-gray"
            >
              Refresh your sofa with the right fabrics, foam, and expert advice
              plus a breakdown of reupholstery costs in Singapore.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 lg:grid lg:grid-cols-3">
            {articles.map((article, index) => (
              <div
                key={`${article.image}-${index}`}
                data-tip-tile
                className="w-full max-w-91 sm:w-[calc(50%-0.75rem)] lg:w-auto lg:max-w-none"
              >
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  aria-label={`Read ${featuredPost.title}`}
                  className="group relative block h-77.75 w-full overflow-hidden rounded-2xl transition-[transform,box-shadow] duration-300 ease-out hover:shadow-blogcard focus-visible:shadow-blogcard focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-custom-green motion-safe:active:scale-[0.98] [@media(hover:hover)]:motion-safe:hover:-translate-y-1 motion-reduce:transition-none"
                >
                  <Image
                    src={article.image}
                    alt={article.alt}
                    fill
                    sizes="(max-width: 639px) 364px, (max-width: 1023px) 50vw, 364px"
                    className="object-cover transition-[transform,opacity] duration-500 ease-out [@media(hover:hover)]:group-hover:opacity-0 [@media(hover:hover)]:group-focus-visible:opacity-0 [@media(hover:hover)]:motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                  />

                  <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/90 via-black/55 via-40% to-transparent to-75% p-5 transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none [@media(hover:hover)]:bg-white [@media(hover:hover)]:bg-none [@media(hover:hover)]:p-6 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
                    <h3 className="text-lg font-semibold leading-120 text-white [@media(hover:hover)]:text-xl [@media(hover:hover)]:text-rich-black">
                      {featuredPost.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-160 text-white/85 [@media(hover:hover)]:line-clamp-4 [@media(hover:hover)]:text-base [@media(hover:hover)]:text-[#555555]">
                      {featuredPost.des}
                    </p>
                    <span className="mt-3 inline-flex w-fit items-center gap-1 text-sm font-semibold text-white [@media(hover:hover)]:mt-auto [@media(hover:hover)]:pt-6 [@media(hover:hover)]:text-base [@media(hover:hover)]:text-custom-green">
                      Learn More
                      <Image
                        src="/assets/images/svg/green-arrow.svg"
                        alt=""
                        width={20}
                        height={20}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div data-tip-cta className="mt-7.5 flex justify-center">
            <Link href="/blog">
              <button
                type="button"
                className="relative overflow-hidden active:scale-95 group rounded-full bg-[#19AE1A] px-7 py-3 text-base leading-160 font-semibold text-white border border-transparent cursor-pointer transition-all duration-500 hover:border-[#B7F5D5] hover:shadow-[0_0_0_3px_rgba(183,245,213,0.12),0_8px_30px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-custom-green"
              >
                <span className="relative z-10 transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
                  Show More
                </span>

                <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(190,255,220,0.4),transparent_75%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>

                <span className="absolute inset-y-0 left-[-80%] w-1/2 skew-x-[-25deg] bg-linear-to-r from-transparent via-white/30 to-transparent group-hover:left-[140%] transition-all duration-1000 ease-in-out"></span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
