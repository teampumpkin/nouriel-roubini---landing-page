'use client'

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../../../../ui/button";
import { Separator } from "../../../../ui/separator";

export const FooterSection = (): JSX.Element => {
  const quickLinks = [
    "BIO",
    "ACADEMIA",
    "FORESIGHTS",
    "INSIGHTS",
    "MEDIA",
    "BOOKS",
    "PRESS KIT",
    "CONTACT US",
  ];

  return (
    <footer className="w-full pt-20 pb-0 px-0 flex-[0_0_auto] flex flex-col items-start relative bg-white">
      <div className="h-[468px] self-stretch w-full flex flex-col items-start relative bg-white">
        <div className="relative self-stretch w-full h-[468px]">
          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
            <Separator className="absolute w-[1248px] h-[11px] -top-1.5 left-4 bg-[url(https://c.animaapp.com/mezigjm2s7FmIi/img/divider.svg)] bg-no-repeat bg-cover" />
          </div>

          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
            <Image
              className="absolute w-[104px] h-6 top-[129px] left-[1134px]"
              alt="Frame"
              src="https://c.animaapp.com/mezigjm2s7FmIi/img/frame-963.svg"
              width={104}
              height={24}
            />
          </div>

          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            <Button className="flex w-[225px] items-center justify-center gap-[7.2px] px-[14.4px] py-0 absolute top-[81px] left-[1013px] bg-black hover:bg-gray-800 transition-colors h-auto">
              <Image
                className="ml-[-0.20px] relative w-[14.4px] h-[14.4px]"
                alt="Svg"
                src="https://c.animaapp.com/mezigjm2s7FmIi/img/svg.svg"
                width={14.4}
                height={14.4}
              />
              <span className="relative w-fit mr-[-0.20px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-white text-[14.4px] tracking-[-0.14px] leading-[13.0px] whitespace-nowrap">
                INVITE NOURIEL TO SPEAK
              </span>
            </Button>
          </div>

          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:300ms]">
            <div className="flex flex-col w-[98px] items-start absolute top-[81px] left-[180px]">
              <div className="flex items-start relative self-stretch w-full flex-[0_0_auto]">
                <div className="relative w-[136px] mt-[-1.00px] mr-[-38.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-[#b5b5b5] text-[13px] tracking-[0] leading-[normal]">
                  READ NOURIEL&apos;S COLUMNS ON
                </div>
              </div>

              <div className="relative w-[52px] h-2" />

              <div className="flex flex-col items-start gap-1 relative self-stretch w-full flex-[0_0_auto]">
                <Link
                  href="#"
                  className="relative w-[99px] mt-[-1.00px] mr-[-1.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-black text-[13px] tracking-[0] leading-[normal] cursor-pointer hover:text-gray-600 transition-colors"
                >
                  PROJECT
                  <br />
                  SYNDICATE
                </Link>
              </div>
            </div>
          </div>

          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:350ms]">
            <div className="flex flex-col w-[98px] items-start absolute top-[173px] left-[180px]">
              <div className="flex w-[127px] items-start relative flex-[0_0_auto] mr-[-29.00px]">
                <div className="relative w-44 mt-[-1.00px] mr-[-49.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-[#b5b5b5] text-[13px] tracking-[0] leading-[normal]">
                  VIST NOURIEL&apos;S ECONOMIC INDICATOR RESEARCH SERVICE
                </div>
              </div>

              <div className="relative w-[52px] h-2" />

              <div className="flex flex-col items-start gap-1 relative self-stretch w-full flex-[0_0_auto]">
                <Link
                  href="#"
                  className="relative w-[136px] mt-[-1.00px] mr-[-38.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-black text-[13px] tracking-[0] leading-[normal] cursor-pointer hover:text-gray-600 transition-colors"
                >
                  THE BOOM BUST SIGNAL
                </Link>
              </div>
            </div>
          </div>

          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <nav className="flex flex-col w-[98px] items-start absolute top-20 left-[42px]">
              <div className="flex items-start relative self-stretch w-full flex-[0_0_auto]">
                <div className="relative w-[119px] mt-[-1.00px] mr-[-21.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-[#b5b5b5] text-[13px] tracking-[0] leading-[normal]">
                  QUICK LINKS
                </div>
              </div>

              <div className="relative w-[52px] h-2" />

              <div className="inline-flex flex-col items-start gap-1 relative flex-[0_0_auto] mr-[-10.00px]">
                {quickLinks.map((link, index) => (
                  <Link
                    key={link}
                    href="#"
                    className="relative [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-black text-[13px] tracking-[0] leading-[normal] hover:text-gray-600 transition-colors cursor-pointer"
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:500ms]">
            <div className="inline-flex flex-col items-end gap-1 absolute top-[225px] left-[1086px]">
              <div className="inline-flex flex-col items-start relative flex-[0_0_auto] opacity-75">
                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <Link
                    href="#"
                    className="relative w-fit mt-[-1.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-black text-[13px] tracking-[0] leading-[normal] hover:text-gray-600 transition-colors cursor-pointer"
                  >
                    PRIVACY STATEMENT
                  </Link>
                </div>
              </div>

              <div className="inline-flex flex-col items-start relative flex-[0_0_auto] opacity-75">
                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-black text-[13px] tracking-[0] leading-[normal]">
                    ©2025 NOURIEL ROUBINI
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:700ms]">
            <div className="absolute w-[1256px] h-[162px] top-[306px] left-0">
              <div className="w-[165px] h-[162px] top-0 bg-[url(https://c.animaapp.com/mezigjm2s7FmIi/img/vector-2.svg)] bg-[100%_100%] absolute left-0">
                <Image
                  className="absolute w-[165px] h-[162px] top-0 left-0"
                  alt="Vector"
                  src="https://c.animaapp.com/mezigjm2s7FmIi/img/vector-1.svg"
                  width={165}
                  height={162}
                />

                <Image
                  className="absolute w-[164px] h-[162px] top-0 left-0"
                  alt="Clip path group"
                  src="https://c.animaapp.com/mezigjm2s7FmIi/img/clip-path-group.png"
                  width={164}
                  height={162}
                />
              </div>

              <div className="flex w-[1076px] h-[157px] items-start gap-[20.24px] absolute top-1 left-[181px]">
                <div className="relative w-fit mt-[-0.57px] mb-[-5.53px] [font-family:'Neue_Montreal-Bold',Helvetica] font-bold text-black text-[135.5px] tracking-[0] leading-[normal]">
                  NOURIEL
                </div>

                <div className="relative w-fit mt-[-0.57px] mb-[-5.53px] mr-[-9.61px] [text-shadow:80.98px_20.24px_20.24px_#00000040] [font-family:'Neue_Montreal-Light',Helvetica] font-light text-black text-[135.5px] tracking-[0] leading-[normal]">
                  ROUBINI
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};