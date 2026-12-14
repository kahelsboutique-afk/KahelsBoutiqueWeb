import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FEATURED_COLLECTIONS } from "@/data/homepage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedCollections() {
  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="scroll-mt-20 bg-ivory py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div id="collections-heading">
          <SectionHeading
            eyebrow="Curated Wardrobes"
            title="Signature Collections"
            subtitle="Designed with grace for every milestone—from heirloom Filipiniana heritage to storybook princess celebrations."
          />
        </div>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-6">
          {FEATURED_COLLECTIONS.map((collection, idx) => (
            <article
              key={collection.id}
              id={`collection-${collection.slug}`}
              className="group scroll-mt-24 flex flex-col h-full bg-white border border-blush/40 transition-colors duration-300 hover:border-kahel/60"
            >
              <Reveal variant="image" delayMs={idx * 70}>
                <a
                  href={collection.href}
                  className="block relative aspect-[3/4] w-full overflow-hidden bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel"
                >
                  <Image
                    src={collection.image.src}
                    alt={collection.image.alt}
                    fill
                    quality={85}
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className={`object-cover ${collection.image.objectPosition ?? "object-top"} transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-deep/30 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"
                  />
                </a>
              </Reveal>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <Reveal variant="up" delayMs={idx * 70 + 60}>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-kahel mb-2">
                      {collection.tagline}
                    </p>
                  </Reveal>
                  <Reveal variant="headline" delayMs={idx * 70 + 120}>
                    <h3 className="font-serif text-2xl font-normal text-espresso leading-snug">
                      {collection.name}
                    </h3>
                  </Reveal>
                  <Reveal variant="up" delayMs={idx * 70 + 180}>
                    <p className="mt-2.5 text-sm leading-relaxed text-espresso/75">
                      {collection.description}
                    </p>
                  </Reveal>
                </div>

                <div className="mt-6 pt-4 border-t border-blush/35">
                  <Reveal variant="button" delayMs={idx * 70 + 230}>
                    <a
                      href={collection.href}
                      className="inline-flex min-h-[36px] items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-espresso group-hover:text-kahel transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                        aria-hidden="true"
                      />
                    </a>
                  </Reveal>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
