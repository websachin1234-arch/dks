"use client";

import React from "react";
import Image from "next/image";
import { footerData } from "@/utils/helper";

const Divider = () => (
  <Image
    width={1}
    height={20}
    src={footerData.divider.src}
    alt={footerData.divider.alt}
    className="max-sm:h-4"
  />
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-soft-ivory overflow-x-hidden">
      <div className="footer-container max-w-314.25 px-5 mx-auto pt-22.5 pb-10 max-xl:pt-20 max-lg:pt-16 max-md:pt-14 max-sm:pt-12">
        <div className="flex justify-between gap-5 xl:gap-10 max-lg:flex-col max-lg:gap-10 max-md:gap-8 max-sm:gap-7">
          <div className="max-w-133.75 w-full max-lg:max-w-full">
            <div className="border-b border-soft-black mb-5 max-md:mb-4">
              <a href={footerData.logo.href} className="inline-block">
                <Image
                  width={193}
                  height={41}
                  src={footerData.logo.src}
                  alt={footerData.logo.alt}
                  className="w-48.25 h-auto max-sm:w-40"
                />
              </a>

              <p className="mt-6 mb-8 font-normal text-base text-dark-gray leading-163 max-md:mt-5 max-md:mb-6 max-sm:text-sm">
                {footerData.introduction}
              </p>
            </div>

            <div className="flex max-w-133.75 w-full justify-between gap-5 max-md:flex-col max-md:gap-6 max-sm:gap-5">
              <div className="max-w-58.25 w-full max-md:max-w-full">
                <div className="flex gap-2 mb-6.75 max-md:mb-5">
                  <div className="min-w-5 h-5">
                    <Image
                      src={footerData.address.icon}
                      alt={footerData.address.alt}
                      width="11"
                      height="16"
                    />
                  </div>

                  <a
                    target="_blank"
                    href={footerData.address.href}
                    className="font-normal text-base text-dark-gray leading-163 max-sm:text-sm"
                  >
                    {footerData.address.text}
                  </a>
                </div>

                <div className="flex justify-between items-center gap-4 max-[420px]:flex-col max-[420px]:items-start">
                  <div className="flex gap-2 items-center">
                    <div className="w-5 h-5 flex items-center">
                      <Image
                        width={16}
                        height={14}
                        src={footerData.follow.icon}
                        alt={footerData.follow.alt}
                      />
                    </div>

                    <p className="text-rich-black font-medium text-base max-sm:text-sm leading-163">
                      {footerData.follow.label}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    {footerData.socials.map((obj, idx) => (
                      <a
                        key={idx}
                        href={obj.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={obj.name}
                        className="group inline-block"
                      >
                        <div className="w-5 h-5 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-6">
                          <Image
                            width={20}
                            height={20}
                            src={obj.icon}
                            alt={obj.name}
                            className="w-full h-full transition-all duration-300 ease-out group-hover:scale-110"
                          />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="max-w-61 w-full max-md:max-w-full">
                {footerData.contacts.map((obj, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-2 mb-2.25 ${
                      obj.type === "email" ? "items-start" : "items-center"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 shrink-0 flex justify-center ${
                        obj.type === "email"
                          ? "items-center"
                          : "justify-center items-center"
                      }`}
                    >
                      <Image
                        width={obj.iconWidth}
                        height={obj.iconHeight}
                        src={obj.icon}
                        alt={obj.type}
                      />
                    </div>

                    <div
                      className={
                        obj.type === "email" ? "min-w-0" : "flex flex-wrap"
                      }
                    >
                      {obj.links.map((link, linkIdx) => (
                        <React.Fragment key={linkIdx}>
                          <a
                            href={link.href}
                            className="text-dark-gray text-base leading-163 max-sm:text-sm transition-all duration-300 hover:text-vivid-green break-all"
                          >
                            {link.text}
                          </a>

                          {obj.type === "email" &&
                            linkIdx !== obj.links.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pl-19.5 border-l border-soft-black max-lg:border-l-0 max-lg:border-t max-lg:pl-0 max-lg:pt-8 max-lg:w-full max-md:pt-7 max-sm:pt-6">
            <div className="flex pb-8 gap-3.25 flex-wrap items-center max-md:pb-6 max-md:gap-2.5 max-sm:gap-2">
              {footerData.navigation.map((obj, idx) => (
                <React.Fragment key={idx}>
                  <a
                    href={obj.href}
                    className="text-dark-gray font-normal text-base leading-163 transition-all duration-300 hover:text-vivid-green max-sm:text-sm"
                  >
                    {obj.label}
                  </a>

                  {idx !== footerData.navigation.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </div>

            <div className="gap-3.75 flex pt-8 pb-8.75 border-y border-soft-black flex-wrap max-md:gap-3 max-md:pt-6 max-md:pb-6 max-sm:gap-3 max-sm:pt-5 max-sm:pb-5">
              {footerData.gallery.map((obj, idx) => (
                <div key={idx} className="overflow-hidden shrink-0">
                  <Image
                    width={81}
                    height={70}
                    src={obj.src}
                    alt={`${footerData.galleryAltPrefix} ${idx + 1}`}
                    className="object-cover block transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {footerData.serviceGroups.map((group, groupIdx) => (
              <div
                key={groupIdx}
                className={`gap-2.5 flex pb-3 flex-wrap items-center max-sm:gap-2 ${
                  groupIdx === 0
                    ? "pt-5 max-md:pt-5 max-md:gap-2 max-sm:pt-4 max-sm:pb-2"
                    : ""
                } ${
                  groupIdx < 2
                    ? "transition-all duration-300 hover:text-vivid-green"
                    : ""
                }`}
              >
                {group.items.map((obj, idx) => (
                  <React.Fragment key={idx}>
                    <a
                      href={obj.href}
                      className="font-normal text-base text-dark-gray leading-163 transition-all duration-300 hover:text-vivid-green max-sm:text-sm"
                    >
                      {obj.label}
                    </a>

                    {idx !== group.items.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </div>
            ))}

            <a
              href={footerData.termsOfService.href}
              className="font-normal text-base text-dark-gray leading-163 transition-all duration-300 hover:text-vivid-green max-sm:text-sm"
            >
              {footerData.termsOfService.label}
            </a>
          </div>
        </div>
      </div>

      <div className="py-4.25 border-t border-soft-black max-w-337 px-5 mx-auto max-md:py-4 max-sm:py-3.5">
        <p className="text-center text-base font-normal text-rich-black leading-163 max-md:text-sm max-sm:text-xs">
          {footerData.copyright.prefix} {currentYear}{" "}
          {footerData.copyright.text}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
