'use client'

import React from "react";
import Image from "next/image";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="relative w-full h-[805px] bg-neutral-50 overflow-hidden">
      {/* Main title */}
      <div className="absolute top-[52px] left-1/2 transform -translate-x-1/2">
        <h1 className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] [font-family:'Neue_Montreal-Bold',Helvetica] font-bold text-foundation-blackblack-400 text-[79.2px] tracking-[0] leading-[normal] whitespace-nowrap">
          BIOGRAPHY
        </h1>
      </div>

      {/* Main content container */}
      <div className="absolute top-[196px] left-1/2 transform -translate-x-1/2 w-[1264px] h-[609px]">
        {/* Main image */}
        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] absolute w-[1248px] h-[596px] top-0 left-0 bg-white shadow-sm">
          <Image
            className="w-full h-full object-cover"
            alt="Socrates DO"
            src="https://c.animaapp.com/mezigjm2s7FmIi/img/socrates--do-6462-1.png"
            fill
            sizes="1248px"
            priority
          />
        </div>

        {/* Quote overlay */}
        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms] absolute top-[419px] right-0 w-[628px] h-[190px] bg-neutral-50 flex items-start pt-4 pb-[127px] px-4">
          <div className="flex flex-col items-start relative flex-1 grow">
            <p className="relative self-stretch mt-[-1.00px] [font-family:'Neue_Montreal-Bold',Helvetica] font-bold text-neutral-950 text-[15px] tracking-[-0.18px] leading-[16.5px]">
              PREDICTING THE UNTHINKABLE. <br />
              EXPLAINING THE INEVITABLE.
            </p>
          </div>

          <Image
            className="relative flex-[0_0_auto]"
            alt="Container"
            src="https://c.animaapp.com/mezigjm2s7FmIi/img/container-14.svg"
            width={24}
            height={24}
          />
        </div>
      </div>
    </section>
  );
};