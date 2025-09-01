'use client'

import React from "react";
import Image from "next/image";
import { Badge } from "../../../../ui/badge";

export const ContentSection = (): JSX.Element => {
  const speakingCategories = [
    {
      label: "MEDIA OUTLETS",
      image: "https://c.animaapp.com/mezigjm2s7FmIi/img/frame-965.svg",
      topPosition: "top-7",
    },
    {
      label: "CORPORATE + GLOBAL CONFERENCES",
      image: "https://c.animaapp.com/mezigjm2s7FmIi/img/frame-967.svg",
      topPosition: "top-[194px]",
    },
    {
      label: "POLICY/INSTITUTIONS",
      image: "https://c.animaapp.com/mezigjm2s7FmIi/img/frame-966.svg",
      topPosition: "top-[361px]",
    },
  ];

  return (
    <section className="flex flex-col items-start px-4 py-20 relative self-stretch w-full flex-[0_0_auto] bg-[#f3f3f3]">
      <Image
        className="relative self-stretch w-full flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0"
        alt="Divider"
        src="https://c.animaapp.com/mezigjm2s7FmIi/img/divider-4.svg"
        width={1248}
        height={11}
      />

      <header className="flex flex-col items-start pt-[72px] pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] opacity-80">
          <div className="inline-flex items-start relative flex-[0_0_auto]">
            <h2 className="relative w-fit mt-[-1.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-[#ee3524] text-base tracking-[0] leading-[19.2px] whitespace-nowrap translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
              NOTABLE SPEAKING ENGAGEMENTS
            </h2>
          </div>
        </div>
      </header>

      <div className="flex flex-col items-center justify-center gap-8 pt-10 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
        {speakingCategories.map((category, index) => (
          <div
            key={category.label}
            className="relative self-stretch w-full flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0"
            style={{ "--animation-delay": `${400 + index * 200}ms` }}
          >
            <Image
              className="relative self-stretch w-full flex-[0_0_auto]"
              alt="Frame"
              src={category.image}
              width={1248}
              height={150}
            />
          </div>
        ))}

        {speakingCategories.map((category, index) => (
          <Badge
            key={`badge-${category.label}`}
            variant="secondary"
            className={`inline-flex h-9 items-center justify-center gap-2.5 px-2 py-2.5 absolute ${category.topPosition} left-px bg-[#f3f3f3] translate-y-[-1rem] animate-fade-in opacity-0`}
            style={{ "--animation-delay": `${600 + index * 200}ms` }}
          >
            <span className="relative w-fit mt-[-1.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-[#494c4f] text-[13px] tracking-[7.00px] leading-[15.6px] whitespace-nowrap">
              {category.label}
            </span>
          </Badge>
        ))}
      </div>
    </section>
  );
};