import Image from "next/image";
import { CRAFTSMANSHIP_CHAPTERS, CRAFTSMANSHIP_SECTION_HEADER } from "@/data/homepage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CraftsmanshipSection() {
  return (
    <section
      id="craftsmanship"
      aria-labelledby="craftsmanship-heading"
      className="scroll-mt-20 bg-ivory py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div id="craftsmanship-heading">
          <SectionHeading
            eyebrow={CRAFTSMANSHIP_SECTION_HEADER.eyebrow}
            title={CRAFTSMANSHIP_SECTION_HEADER.title}
            subtitle={CRAFTSMANSHIP_SECTION_HEADER.subtitle}
          />
        </div>

        <div className="mt-14 sm:mt-16 lg:mt-20 space-y-14 sm:space-y-20 lg:space-y-24">
          {CRAFTSMANSHIP_CHAPTERS.map((chapter) => {
            const isImageRight = chapter.imagePosition === "right";
            const isPortrait = chapter.id === "craft-silhouettes";

            return (
              <div
                key={chapter.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    isImageRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Reveal variant="image">
                    <div
                      className={`group relative overflow-hidden bg-cream border border-blush/50 ${
                        isPortrait ? "aspect-[4/5] max-w-lg mx-auto lg:max-w-none" : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={chapter.image.src}
                        alt={chapter.image.alt}
                        fill
                        quality={85}
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className={`object-cover ${chapter.image.objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                      />
                    </div>
                  </Reveal>
                </div>

                {/* Narrative Column */}
                <div
                  className={`lg:col-span-6 ${
                    isImageRight ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
                  }`}
                >
                  <Reveal variant="up" delayMs={0}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-kahel mb-3">
                      {chapter.eyebrow}
                    </p>
                  </Reveal>
                  <Reveal variant="headline" delayMs={90}>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-espresso leading-[1.15]">
                      {chapter.title}
                    </h3>
                  </Reveal>
                  <Reveal variant="up" delayMs={170}>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-espresso/80 max-w-xl">
                      {chapter.description}
                    </p>
                  </Reveal>

                  <Reveal variant="button" delayMs={250}>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {chapter.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="inline-flex items-center border border-blush bg-white/90 px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium text-espresso"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
