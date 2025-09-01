'use client'

import React from "react";
import Image from "next/image";
import { Separator } from "../../../../ui/separator";

export const InfluenceSection = (): JSX.Element => {
  const achievements = [
    {
      logo: "https://c.animaapp.com/mezigjm2s7FmIi/img/container-10.svg",
      description: '"TIMES 100 SCIENTIST AND THINKERS"',
      decorative: "https://c.animaapp.com/mezigjm2s7FmIi/img/container-8.svg",
    },
    {
      logo: "https://c.animaapp.com/mezigjm2s7FmIi/img/container-11.svg",
      description: '"FOREIGN POLICY TOP 100 GLOBAL THINKERS"',
      decorative: "https://c.animaapp.com/mezigjm2s7FmIi/img/container-8.svg",
    },
    {
      logo: "https://c.animaapp.com/mezigjm2s7FmIi/img/container-12.svg",
      description: 'PROFILED BY THE NEW YORK TIMES AS "THE WHO GOT IT RIGHT"',
      decorative: "https://c.animaapp.com/mezigjm2s7FmIi/img/container-8.svg",
    },
  ];

  return (
    <section className="px-4 py-20 bg-[#f3f3f3] flex flex-col items-center relative w-full">
      <div className="flex flex-col items-start relative w-full max-w-none">
        <div className="flex flex-col items-start gap-20 relative w-full">
          <div className="flex flex-col items-start gap-10 relative w-full">
            <header className="flex flex-col items-start relative w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
              <Image
                className="relative w-full"
                alt="Divider"
                src="https://c.animaapp.com/mezigjm2s7FmIi/img/divider-2.svg"
                width={1248}
                height={11}
              />

              <div className="flex items-center justify-between px-0 py-[28.8px] relative w-full">
                <h2 className="relative w-[200px] mt-[-1.00px] [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-neutral-950 text-4xl tracking-[0] leading-[43.9px]">
                  INFLUENCE
                </h2>

                <div className="relative w-fit mt-[-1.00px] [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-neutral-950 text-4xl text-right tracking-[0] leading-[43.9px] whitespace-nowrap">
                  &amp;
                </div>

                <h2 className="relative w-[200px] mt-[-1.00px] [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-neutral-950 text-4xl text-right tracking-[0] leading-[43.9px]">
                  IMPACT
                </h2>
              </div>

              <Image
                className="relative w-full"
                alt="Divider"
                src="https://c.animaapp.com/mezigjm2s7FmIi/img/divider-1.svg"
                width={1248}
                height={11}
              />
            </header>

            <div className="flex items-center justify-center px-0 py-10 relative w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
              <div className="flex items-center justify-around gap-[360px] relative flex-1">
                <p className="relative w-[656px] mt-[-1.00px] [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-transparent text-[44px] text-center tracking-[0] leading-[44px]">
                  <span className="text-neutral-950 leading-[50.6px]">
                    Shaping economic thought across{" "}
                  </span>

                  <span className="[font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-neutral-950 leading-[50.6px]">
                    GOVERNMENTS, MARKETS, AND MEDIA{" "}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start relative w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            <Separator className="bg-neutral-50 opacity-25" />

            <div className="flex flex-col items-start relative w-full">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex flex-col items-start relative w-full"
                >
                  <div className="flex items-start gap-[130.8px] pt-[14.4px] pb-[28.8px] px-0 relative w-full">
                    <Image
                      className="relative w-[276px] h-[72px] z-[2]"
                      alt="Achievement logo"
                      src={achievement.logo}
                      width={276}
                      height={72}
                    />

                    <div className="flex flex-col w-[567.6px] items-start relative self-stretch z-[1] opacity-80">
                      <div className="inline-flex items-start relative">
                        <div className="relative w-fit mt-[-1.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-[#27231f] text-[13px] tracking-[0] leading-[14.9px] whitespace-nowrap">
                          {achievement.description}
                        </div>
                      </div>
                    </div>

                    <Image
                      className="relative flex-1 z-0"
                      alt="Decorative element"
                      src={achievement.decorative}
                      width={100}
                      height={20}
                    />
                  </div>

                  <Separator className="bg-neutral-50 opacity-25" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};