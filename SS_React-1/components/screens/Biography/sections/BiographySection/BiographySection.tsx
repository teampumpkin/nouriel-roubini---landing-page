'use client'

import { ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../ui/accordion";
import { Button } from "../../../../ui/button";

const coreThemes = [
  "AI Leading to Secular Boom And Which Risks",
  "Impact of AI and Tech Innovation on Jobs and Labor",
  "Global Climate Change Economics: What Feasible Options?",
  "Global Macroeconomic Outlook: Growth or Recession?",
  "Outlook for the Fed, Other Central Banks and Central Bank Independence?",
  "Is American Exceptionalism and the US Dollar's Exorbitant Privilege Over?",
  "Will the US Dollar Weaken Over Time and Lose Its Global Reserve Currency Status?",
  "Market and Asset Price Ahead: New Highs or Bursting Bubbles?",
  "Economic and Market Impacts of Geopolitical Risks",
  "Financial and Debt Crises Ahead and Where?",
  "Secular Stagflation Ahead Or Secular Boom?",
];

export const BiographySection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start gap-2.5 pt-[72px] pb-0 px-0 flex-[0_0_auto] relative self-stretch w-full">
      <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col items-center gap-[72px] pt-0 pb-[72px] px-4 relative self-stretch w-full flex-[0_0_auto]">
          <Image
            className="relative self-stretch w-full flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]"
            alt="Divider"
            src="https://c.animaapp.com/mezigjm2s7FmIi/img/divider-3.svg"
            width={1248}
            height={11}
          />

          <div className="flex flex-col items-center gap-10 relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex flex-col items-start gap-[30px] relative self-stretch w-full">
              <div className="relative self-stretch w-full">
                <div className="relative w-full max-w-[1248px] mx-auto">
                  <Image
                    className="absolute w-[410px] h-[410px] top-[591px] right-0 object-cover translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]"
                    alt="Vector"
                    src="https://c.animaapp.com/mezigjm2s7FmIi/img/vector.png"
                    width={410}
                    height={410}
                  />

                  <div className="relative w-full">
                    <div className="w-full max-w-[829px] h-[1222px] top-[185px] relative">
                      <Image
                        className="absolute w-[417px] h-[816px] top-[406px] right-0 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]"
                        alt="Vector"
                        src="https://c.animaapp.com/mezigjm2s7FmIi/img/vector-3.svg"
                        width={417}
                        height={816}
                      />

                      <Image
                        className="absolute w-[417px] h-[816px] top-0 left-0 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]"
                        alt="Vector"
                        src="https://c.animaapp.com/mezigjm2s7FmIi/img/vector-4.svg"
                        width={417}
                        height={816}
                      />
                    </div>

                    <div className="flex flex-col w-full max-w-[763px] items-start gap-8 absolute top-0 right-0 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:300ms]">
                      <h1 className="relative self-stretch mt-[-1.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-normal text-transparent text-[44px] tracking-[0] leading-[44px]">
                        <span className="font-medium text-neutral-950 leading-[0.1px]">
                          DR. ROUBINI&apos;S VIEWS ON GLOBAL ECONOMIC ISSUES{" "}
                        </span>

                        <span className="font-medium text-[#ee3524] leading-[50.6px]">
                          ARE WIDELY SOUGHT AND CITED BY THE MEDIA.
                        </span>
                      </h1>

                      <p className="relative self-stretch [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-foundation-blackblack-400 text-base tracking-[0] leading-6">
                        Dr. Nouriel Roubini is one of the world&apos;s most
                        influential economists and thought leaders, captivating
                        audiences with his sharp insights and unrivaled ability
                        to forecast global trends. A celebrated speaker,
                        educator, advisor, and portfolio manager, he combines
                        deep expertise with first-hand experience gained through
                        extensive global travel and high-level discussions with
                        the world&apos;s most powerful financial and political
                        leaders.
                        <br />
                        <br />
                        Recognized by Time magazine as one of the &quot;Top 100
                        Scientists and Thinkers&quot; shaping our world, Dr.
                        Roubini is best known for his early and accurate
                        prediction of the 2008 global financial crisis, earning
                        him a reputation as a rare voice of foresight in
                        uncertain times.
                        <br />
                        Dynamic and engaging on stage, Dr. Roubini delivers
                        presentations that are both highly informative and
                        compelling, making complex economic issues accessible to
                        audiences worldwide. His commentary is frequently
                        featured on leading business networks, and he has been
                        profiled by premier publications such as The New York
                        Times Magazine and The Financial Times.
                        <br />
                        <br />
                        When organizations seek clarity, perspective, and
                        actionable intelligence on the global economy, they turn
                        to Dr. Roubini.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative self-stretch w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:500ms]">
              <div className="flex flex-col w-full max-w-[763px] items-start gap-8 relative ml-auto">
                <h2 className="relative self-stretch mt-[-1.00px] [font-family:'Neue_Montreal-Medium',Helvetica] font-normal text-transparent text-[44px] tracking-[0] leading-[44px]">
                  <span className="font-medium text-[#ee3524] leading-[50.6px]">
                    CORE THEMES
                  </span>

                  <span className="font-medium text-neutral-950 leading-[0.1px]">
                    {" "}
                    OF HIS GLOBAL BRIEFINGS
                  </span>
                </h2>

                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <Accordion type="multiple" className="w-full">
                    {coreThemes.map((theme, index) => (
                      <AccordionItem
                        key={`theme-${index}`}
                        value={`item-${index}`}
                        className="border-b border-neutral-50/25"
                      >
                        <AccordionTrigger className="flex items-start gap-6 pl-0 pr-[7.2px] py-3.5 relative self-stretch w-full flex-[0_0_auto] hover:no-underline [&[data-state=open]>svg]:rotate-90">
                          <div className="flex flex-col items-start relative flex-1 grow">
                            <div className="flex items-start px-0 py-[2.7px] relative self-stretch w-full flex-[0_0_auto]">
                              <div className="relative flex-1 mt-[-1.00px] font-neue-28-regular font-[number:var(--neue-28-regular-font-weight)] text-neutral-950 text-[length:var(--neue-28-regular-font-size)] tracking-[var(--neue-28-regular-letter-spacing)] leading-[var(--neue-28-regular-line-height)] [font-style:var(--neue-28-regular-font-style)]">
                                {theme}
                              </div>
                            </div>
                          </div>
                          <ChevronRightIcon className="w-[28.8px] h-[28.8px] transition-transform duration-200" />
                        </AccordionTrigger>
                        <AccordionContent>
                          {/* Content would go here if provided */}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>

                  <Button
                    variant="outline"
                    className="inline-flex h-9 items-center justify-center gap-[7.2px] px-[14.4px] py-0 relative mt-8 border border-solid border-neutral-950 bg-transparent hover:bg-neutral-50 transition-colors"
                  >
                    <Image
                      className="relative w-[14.4px] h-[14.4px]"
                      alt="Svg"
                      src="https://c.animaapp.com/mezigjm2s7FmIi/img/svg.svg"
                      width={14.4}
                      height={14.4}
                    />

                    <span className="relative w-fit [font-family:'Neue_Montreal-Medium',Helvetica] font-medium text-neutral-800 text-[14.4px] tracking-[-0.14px] leading-[13.0px] whitespace-nowrap">
                      SEE ALL SPEAKING TOPICS
                    </span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};