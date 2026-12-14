import { ArrowRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/homepage";
import { BOUTIQUE_MEDIA } from "@/data/media";
import { Button } from "@/components/ui/Button";
import { HeroVideo } from "@/components/ui/HeroVideo";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full bg-cream"
    >
      {/* Mobile (<768px): Video portrait stage on top + Warm Cream content below */}
      <div className="md:hidden flex flex-col">
        <div className="relative w-full aspect-square overflow-hidden bg-cream">
          <HeroVideo
            src={BOUTIQUE_MEDIA.heroVideo.src}
            ariaLabel={BOUTIQUE_MEDIA.heroVideo.alt}
            className="h-full w-full object-cover object-top scale-[1.06]"
            buttonPositionClass="bottom-5 right-4"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-cream via-cream/35 to-transparent"
          />
        </div>

        <div className="bg-cream px-5 pt-4 pb-12 text-center">
          <p className="hero-animate text-[11px] font-semibold uppercase tracking-[0.26em] text-kahel mb-2.5">
            {HERO_CONTENT.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="hero-animate-delay-1 font-serif text-[2.2rem] leading-[1.08] font-normal text-espresso tracking-[-0.01em]"
          >
            {HERO_CONTENT.headline}
          </h1>
          <p className="hero-animate-delay-1 mt-4 text-sm leading-relaxed text-espresso/85 max-w-md mx-auto">
            {HERO_CONTENT.supportingText}
          </p>
          <p className="hero-animate-delay-1 mt-3 text-[10px] uppercase tracking-[0.2em] text-espresso/60 font-medium">
            {HERO_CONTENT.pillars}
          </p>
          <div className="hero-animate-delay-2 mt-7 flex flex-col gap-3 max-w-sm mx-auto">
            <Button href={HERO_CONTENT.primaryCta.href} variant="primary" className="w-full">
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href={HERO_CONTENT.secondaryCta.href}
              variant="outline-espresso"
              className="w-full"
            >
              {HERO_CONTENT.secondaryCta.label}
            </Button>
          </div>
        </div>
      </div>

      {/* Tablet (>=768px) & Desktop (>=1024px): Full-width seamless champagne hero (#E8E0C7) matching video studio backdrop */}
      <div className="hidden md:flex relative w-full min-h-[600px] lg:min-h-[84svh] max-h-[920px] items-center overflow-hidden bg-hero-champagne">
        <div className="absolute inset-y-0 right-0 w-[60%] lg:w-[59%] xl:w-[58%] overflow-hidden">
          <HeroVideo
            src={BOUTIQUE_MEDIA.heroVideo.src}
            ariaLabel={BOUTIQUE_MEDIA.heroVideo.alt}
            className="h-full w-full object-cover object-top scale-[1.06]"
            buttonPositionClass="bottom-6 right-6"
          />
          {/* Seamless left-edge feather into #E8E0C7 studio canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-28 lg:w-40 bg-gradient-to-r from-hero-champagne via-hero-champagne/75 to-transparent"
          />
        </div>

        {/* Soft left canvas blend keeping typography sharp on #E8E0C7 without darkening the subject */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E8E0C7_0%,#E8E0C7_38%,rgba(232,224,199,0.85)_44%,rgba(232,224,199,0)_52%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-8 lg:px-12 py-20 lg:py-28">
          <div className="md:max-w-[330px] lg:max-w-md xl:max-w-lg">
            <p className="hero-animate text-xs font-semibold uppercase tracking-[0.28em] text-kahel-dark mb-4">
              {HERO_CONTENT.eyebrow}
            </p>
            <h1 className="hero-animate-delay-1 font-serif md:text-[2.65rem] lg:text-6xl xl:text-[4.25rem] font-normal leading-[1.06] tracking-[-0.015em] text-espresso">
              {HERO_CONTENT.headline}
            </h1>
            <p className="hero-animate-delay-1 mt-5 md:text-[15px] lg:text-lg leading-relaxed text-espresso/85 max-w-xl">
              {HERO_CONTENT.supportingText}
            </p>
            <p className="hero-animate-delay-1 mt-3 text-[11px] uppercase tracking-[0.22em] text-espresso/70 font-medium">
              {HERO_CONTENT.pillars}
            </p>
            <div className="hero-animate-delay-2 mt-9 flex flex-wrap items-center gap-4">
              <Button href={HERO_CONTENT.primaryCta.href} variant="primary">
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href={HERO_CONTENT.secondaryCta.href} variant="outline-espresso">
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
