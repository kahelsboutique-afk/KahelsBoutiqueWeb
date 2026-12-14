import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FILIPINIANA_FEATURE } from "@/data/homepage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FilipinianaFeatureSection() {
  return (
    <section
      id="filipiniana-heritage"
      aria-labelledby="filipiniana-heritage-heading"
      className="scroll-mt-20 bg-cream border-y border-blush/50 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 lg:order-2">
            <Reveal variant="up" delayMs={0}>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-kahel mb-3">
                {FILIPINIANA_FEATURE.eyebrow}
              </p>
            </Reveal>
            <Reveal variant="headline" delayMs={90}>
              <h2
                id="filipiniana-heritage-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso leading-[1.1]"
              >
                {FILIPINIANA_FEATURE.headline}
              </h2>
            </Reveal>
            <Reveal variant="up" delayMs={170}>
              <p className="mt-5 text-sm sm:text-base lg:text-lg leading-relaxed text-espresso/85 max-w-xl">
                {FILIPINIANA_FEATURE.description}
              </p>
            </Reveal>

            <ul className="mt-7 space-y-2.5 border-l-2 border-kahel/60 pl-4">
              {FILIPINIANA_FEATURE.details.map((detail, idx) => (
                <Reveal key={detail} variant="up" delayMs={220 + idx * 65}>
                  <li className="text-xs sm:text-sm uppercase tracking-[0.16em] font-medium text-espresso/85">
                    {detail}
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal variant="button" delayMs={380}>
              <div className="mt-9">
                <Button href={FILIPINIANA_FEATURE.cta.href} variant="espresso">
                  <span>{FILIPINIANA_FEATURE.cta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Authentic Filipiniana Campaign Portrait */}
          <div className="lg:col-span-6 lg:order-1">
            <Reveal variant="image" delayMs={60}>
              <div className="relative mx-auto max-w-lg lg:max-w-none p-3 sm:p-4 bg-white border border-blush/65 shadow-sm">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream">
                  <Image
                    src={FILIPINIANA_FEATURE.image.src}
                    alt={FILIPINIANA_FEATURE.image.alt}
                    fill
                    quality={85}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className={`object-cover ${FILIPINIANA_FEATURE.image.objectPosition ?? "object-[center_18%]"}`}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
