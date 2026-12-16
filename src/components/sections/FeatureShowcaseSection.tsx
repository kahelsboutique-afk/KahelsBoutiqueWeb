"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";
import {
  DRESS_FEATURE_SHOWCASE,
  FEATURE_SHOWCASE_HEADER,
  type FeatureShowcaseTheme,
} from "@/data/homepage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ThemeStyleConfig {
  cardBg: string;
  cardBorder: string;
  toggleActive: string;
  stepperHover: string;
  pillClass: string;
  badgeBg: string;
  featherDesktop: string;
  featherMobile: string;
  ambientGlow: string;
}

const FEATURE_THEMES: Record<FeatureShowcaseTheme, ThemeStyleConfig> = {
  rose: {
    cardBg: "bg-[#582E3B]",
    cardBorder: "border-[#8A5061]/55",
    toggleActive: "bg-[#C86D85] text-white",
    stepperHover: "hover:bg-[#C86D85] hover:border-[#C86D85]",
    pillClass: "border-[#E3A0B3]/75 bg-[#C86D85]/20 text-[#FCE5EC]",
    badgeBg: "bg-[#582E3B]/80 border-[#F5D6DF]/25",
    featherDesktop: "bg-[linear-gradient(to_right,#582E3B_0%,rgba(88,46,59,0.78)_45%,rgba(88,46,59,0)_100%)]",
    featherMobile: "bg-[linear-gradient(to_top,#582E3B_0%,rgba(88,46,59,0.52)_55%,rgba(88,46,59,0)_100%)]",
    ambientGlow: "bg-[radial-gradient(circle_at_25%_25%,rgba(235,156,178,0.22),transparent_65%)]",
  },
  slate: {
    cardBg: "bg-[#2E3B48]",
    cardBorder: "border-[#5B758F]/50",
    toggleActive: "bg-[#6C9BC2] text-white",
    stepperHover: "hover:bg-[#6C9BC2] hover:border-[#6C9BC2]",
    pillClass: "border-[#9EC2DF]/70 bg-[#6C9BC2]/20 text-[#E5F1FA]",
    badgeBg: "bg-[#2E3B48]/80 border-[#D6E7F5]/25",
    featherDesktop: "bg-[linear-gradient(to_right,#2E3B48_0%,rgba(46,59,72,0.78)_45%,rgba(46,59,72,0)_100%)]",
    featherMobile: "bg-[linear-gradient(to_top,#2E3B48_0%,rgba(46,59,72,0.52)_55%,rgba(46,59,72,0)_100%)]",
    ambientGlow: "bg-[radial-gradient(circle_at_25%_35%,rgba(143,191,230,0.20),transparent_65%)]",
  },
  espresso: {
    cardBg: "bg-espresso-deep",
    cardBorder: "border-espresso/50",
    toggleActive: "bg-kahel text-white",
    stepperHover: "hover:bg-kahel hover:border-kahel",
    pillClass: "border-kahel/80 bg-kahel/12 text-blush",
    badgeBg: "bg-espresso-deep/75 border-cream/20",
    featherDesktop: "bg-[linear-gradient(to_right,#362620_0%,rgba(54,38,32,0.78)_45%,rgba(54,38,32,0)_100%)]",
    featherMobile: "bg-[linear-gradient(to_top,#362620_0%,rgba(54,38,32,0.52)_55%,rgba(54,38,32,0)_100%)]",
    ambientGlow: "bg-[radial-gradient(circle_at_25%_55%,rgba(168,93,50,0.18),transparent_65%)]",
  },
};

const THEME_KEYS: FeatureShowcaseTheme[] = ["rose", "slate", "espresso"];

export function FeatureShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = DRESS_FEATURE_SHOWCASE.length;
  const activeFeature = DRESS_FEATURE_SHOWCASE[activeIndex];
  const activeTheme = FEATURE_THEMES[activeFeature.theme];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="feature-showcase"
      aria-labelledby="feature-showcase-heading"
      className="scroll-mt-20 bg-cream border-y border-blush/50 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div id="feature-showcase-heading">
          <SectionHeading
            eyebrow={FEATURE_SHOWCASE_HEADER.eyebrow}
            title={FEATURE_SHOWCASE_HEADER.title}
          />
        </div>

        <Reveal variant="up" delayMs={120}>
          <div
            className={`mt-10 sm:mt-14 mx-auto max-w-6xl rounded-2xl overflow-hidden text-cream border shadow-xl transition-colors duration-700 ease-out motion-reduce:transition-none ${activeTheme.cardBg} ${activeTheme.cardBorder}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
              {/* Visual Stage: Top on Mobile/Tablet, Right on Desktop */}
              <div className="lg:col-span-6 lg:order-2 w-full lg:flex">
                <div
                  className={`relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[540px] xl:min-h-[580px] overflow-hidden transition-colors duration-700 ease-out motion-reduce:transition-none ${activeTheme.cardBg}`}
                >
                  {DRESS_FEATURE_SHOWCASE.map((item, idx) => {
                    const isCurrent = idx === activeIndex;

                    return (
                      <div
                        key={item.id}
                        aria-hidden={!isCurrent}
                        className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                          isCurrent
                            ? "opacity-100 scale-100 z-10"
                            : "opacity-0 scale-[1.03] z-0 pointer-events-none"
                        }`}
                      >
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          loading={idx === 0 || isCurrent ? "eager" : "lazy"}
                          quality={85}
                          sizes="(max-width: 1023px) 100vw, 50vw"
                          className={`object-cover ${item.image.objectPosition ?? "object-center"}`}
                        />
                      </div>
                    );
                  })}

                  {/* Cross-fading left & bottom feather gradients so theme transitions smoothly */}
                  {THEME_KEYS.map((themeKey) => {
                    const isCurrentTheme = activeFeature.theme === themeKey;
                    const styles = FEATURE_THEMES[themeKey];

                    return (
                      <div key={themeKey} aria-hidden="true">
                        <div
                          className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 lg:hidden z-20 transition-opacity duration-700 ease-out motion-reduce:transition-none ${styles.featherMobile} ${
                            isCurrentTheme ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        <div
                          className={`pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-32 xl:w-40 z-20 transition-opacity duration-700 ease-out motion-reduce:transition-none ${styles.featherDesktop} ${
                            isCurrentTheme ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </div>
                    );
                  })}

                  <div
                    className={`absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 backdrop-blur-xs border px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cream/95 transition-colors duration-700 ease-out motion-reduce:transition-none ${activeTheme.badgeBg}`}
                  >
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")} · Sample Feature
                  </div>
                </div>
              </div>

              {/* Interactive Accordion Panel: Bottom on Mobile/Tablet, Left on Desktop */}
              <div
                className={`relative lg:col-span-6 lg:order-1 p-5 sm:p-8 xl:p-10 flex flex-col justify-center overflow-hidden z-10 transition-colors duration-700 ease-out motion-reduce:transition-none ${activeTheme.cardBg}`}
              >
                {/* Cross-fading ambient radial glow */}
                {THEME_KEYS.map((themeKey) => (
                  <div
                    key={themeKey}
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${FEATURE_THEMES[themeKey].ambientGlow} ${
                      activeFeature.theme === themeKey ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}

                <div className="relative z-10 flex items-start gap-4 sm:gap-5">
                  {/* Vertical Up/Down Stepper Rail (Desktop) */}
                  <div className="hidden sm:flex flex-col items-center gap-2 pt-3 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous feature"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-cream border border-cream/15 hover:text-white transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush cursor-pointer ${activeTheme.stepperHover}`}
                    >
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next feature"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-cream border border-cream/15 hover:text-white transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush cursor-pointer ${activeTheme.stepperHover}`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Accordion Items */}
                  <div className="flex-1 min-w-0 divide-y divide-cream/15">
                    {DRESS_FEATURE_SHOWCASE.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      const panelId = `feature-panel-${item.id}`;
                      const triggerId = `feature-trigger-${item.id}`;

                      return (
                        <div key={item.id} className="first:pt-0 last:pb-0">
                          <button
                            id={triggerId}
                            type="button"
                            aria-expanded={isActive}
                            aria-controls={panelId}
                            onClick={() => setActiveIndex(idx)}
                            className="group w-full py-4 sm:py-[18px] flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush cursor-pointer"
                          >
                            <span
                              className={`font-serif text-xl sm:text-[1.45rem] font-normal leading-snug transition-colors duration-300 ${
                                isActive
                                  ? "text-white"
                                  : "text-cream/80 group-hover:text-white"
                              }`}
                            >
                              {item.title}
                            </span>

                            <span
                              aria-hidden="true"
                              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
                                isActive
                                  ? activeTheme.toggleActive
                                  : "border border-cream/40 text-cream/80 group-hover:border-white group-hover:text-white"
                              }`}
                            >
                              {isActive ? (
                                <Minus className="h-3.5 w-3.5" strokeWidth={2.2} />
                              ) : (
                                <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                              )}
                            </span>
                          </button>

                          <div
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ${
                              isActive
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div className="pb-5 pr-2">
                                <p className="text-sm leading-relaxed text-cream/85">
                                  {item.description}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {item.specs.map((spec) => (
                                    <span
                                      key={spec}
                                      className={`inline-flex items-center rounded-full border px-3.5 py-1 text-[11px] tracking-[0.06em] font-medium transition-colors duration-500 ${activeTheme.pillClass}`}
                                    >
                                      {spec}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile Compact Stepper Controls */}
                <div className="relative z-10 mt-5 pt-4 border-t border-cream/15 flex sm:hidden items-center justify-between text-xs text-cream/85">
                  <span>
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")} · {activeFeature.title}
                  </span>
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous feature"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-cream border border-cream/15 cursor-pointer"
                    >
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next feature"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-cream border border-cream/15 cursor-pointer"
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
