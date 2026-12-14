import Image from "next/image";
import { BRAND_IDENTITY, BRAND_STORY } from "@/data/homepage";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function BrandStorySection() {
  return (
    <section
      id="brand-story"
      aria-labelledby="brand-story-heading"
      className="scroll-mt-20 bg-ivory border-t border-blush/45 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Portrait */}
          <div className="lg:col-span-6">
            <Reveal variant="image">
              <div className="relative mx-auto max-w-lg lg:max-w-none p-3 sm:p-4 bg-white border border-blush/60 shadow-sm">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream">
                  <Image
                    src={BRAND_STORY.image.src}
                    alt={BRAND_STORY.image.alt}
                    fill
                    quality={85}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className={`object-cover ${BRAND_STORY.image.objectPosition ?? "object-top"}`}
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Warm Brand Narrative */}
          <div className="lg:col-span-6">
            <Reveal variant="up" delayMs={0}>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-kahel mb-3">
                {BRAND_STORY.eyebrow}
              </p>
            </Reveal>
            <Reveal variant="headline" delayMs={90}>
              <h2
                id="brand-story-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso leading-[1.12]"
              >
                {BRAND_STORY.headline}
              </h2>
            </Reveal>

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-espresso/85">
              {BRAND_STORY.paragraphs.map((paragraph, index) => (
                <Reveal key={index} variant="up" delayMs={160 + index * 70}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-blush/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Reveal variant="up" delayMs={320}>
                <div className="space-y-1.5">
                  <BrandLogo tone="dark" className="h-12 w-auto" />
                  <p className="text-[11px] uppercase tracking-[0.2em] text-espresso/65 font-medium">
                    {BRAND_IDENTITY.tagline}
                  </p>
                </div>
              </Reveal>
              <Reveal variant="button" delayMs={380}>
                <Button href="#newsletter" variant="espresso" size="md">
                  Stay Connected
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
