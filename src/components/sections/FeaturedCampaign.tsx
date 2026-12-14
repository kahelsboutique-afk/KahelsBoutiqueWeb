import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FEATURED_CAMPAIGN } from "@/data/homepage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedCampaign() {
  return (
    <section
      id="campaign"
      aria-labelledby="campaign-heading"
      className="scroll-mt-20 relative w-full overflow-hidden bg-espresso text-cream"
    >
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex items-end lg:items-center">
        <Image
          src={FEATURED_CAMPAIGN.image.src}
          alt={FEATURED_CAMPAIGN.image.alt}
          fill
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Atmospheric editorial gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-deep/90 via-espresso-deep/55 to-espresso-deep/25 lg:bg-gradient-to-r lg:from-espresso-deep/85 lg:via-espresso-deep/50 lg:to-espresso-deep/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
          <div className="max-w-xl">
            <Reveal variant="up" delayMs={0}>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-blush mb-3">
                {FEATURED_CAMPAIGN.eyebrow}
              </p>
            </Reveal>
            <Reveal variant="headline" delayMs={90}>
              <h2
                id="campaign-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-white"
              >
                {FEATURED_CAMPAIGN.headline}
              </h2>
            </Reveal>
            <Reveal variant="up" delayMs={180}>
              <p className="mt-5 text-sm sm:text-base lg:text-lg leading-relaxed text-cream/90">
                {FEATURED_CAMPAIGN.description}
              </p>
            </Reveal>
            <Reveal variant="button" delayMs={260}>
              <div className="mt-8">
                <Button href={FEATURED_CAMPAIGN.cta.href} variant="primary">
                  <span>{FEATURED_CAMPAIGN.cta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
