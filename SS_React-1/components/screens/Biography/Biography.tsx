import React from "react";
import { Header } from "../../ui/header";
import { BiographySection } from "./sections/BiographySection/BiographySection";
import { ContentSection } from "./sections/ContentSection/ContentSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { InfluenceSection } from "./sections/InfluenceSection/InfluenceSection";

export const Biography = (): JSX.Element => {
  return (
    <>
      <Header />
      <main
        className="flex flex-col items-start relative bg-neutral-50 w-full pt-[84px]"
        data-model-id="73:1605"
      >
        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] w-full">
          <HeroSection />
        </div>

        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms] w-full">
          <InfluenceSection />
        </div>

        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms] w-full">
          <BiographySection />
        </div>

        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms] w-full">
          <ContentSection />
        </div>

        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms] w-full">
          <FooterSection />
        </div>
      </main>
    </>
  );
};