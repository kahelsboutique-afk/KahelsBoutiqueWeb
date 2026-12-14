"use client";

import { useState } from "react";
import Image from "next/image";
import { Info } from "lucide-react";
import { DEMO_BEST_SELLERS } from "@/data/homepage";
import type { Product } from "@/types/catalog";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BestSellersSection() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section
      id="best-sellers"
      aria-labelledby="best-sellers-heading"
      className="scroll-mt-20 bg-cream/50 border-t border-blush/40 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div id="best-sellers-heading">
          <SectionHeading
            eyebrow="Sample Showcase"
            title="Featured Boutique Silhouettes"
            subtitle="Explore four signature demonstration designs previewing our upcoming children's gowns, Filipiniana, and celebration dresses."
          />
        </div>

        {/* Clear non-transactional demonstration notice */}
        <Reveal variant="up" delayMs={120}>
          <div className="mt-8 mx-auto max-w-3xl flex items-start sm:items-center gap-3 border border-blush/70 bg-cream/70 px-4 py-3 text-xs sm:text-sm text-espresso/85">
            <Info className="h-4 w-4 text-kahel shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-espresso">Demo Showcase Only:</strong>{" "}
              Items below are sample product previews. Official pricing, live inventory, and purchasing will launch in an upcoming phase.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-6">
          {DEMO_BEST_SELLERS.map((product, idx) => {
            const primaryImage = product.images[0];

            return (
              <article
                key={product.id}
                className="group flex flex-col h-full bg-white border border-blush/45 transition-colors duration-300 hover:border-kahel/60"
              >
                <Reveal variant="image" delayMs={idx * 65}>
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream">
                    <Image
                      src={primaryImage.src}
                      alt={primaryImage.alt}
                      fill
                      quality={85}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                      className={`object-cover ${primaryImage.objectPosition ?? "object-top"} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                    />
                    <span className="absolute top-3 left-3 bg-white/95 border border-blush/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso">
                      Sample Product
                    </span>
                  </div>
                </Reveal>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <Reveal variant="up" delayMs={idx * 65 + 60}>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-kahel mb-1.5">
                        {product.categoryLabel}
                      </p>
                    </Reveal>
                    <Reveal variant="headline" delayMs={idx * 65 + 115}>
                      <h3 className="font-serif text-xl sm:text-[1.35rem] font-normal text-espresso leading-snug">
                        {product.name}
                      </h3>
                    </Reveal>
                    <Reveal variant="up" delayMs={idx * 65 + 170}>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso/85">
                        {product.priceLabel}
                      </p>
                      <p className="mt-1.5 text-xs text-espresso/70">
                        {product.sizesLabel}
                      </p>
                    </Reveal>
                  </div>

                  <div className="mt-6">
                    <Reveal variant="button" delayMs={idx * 65 + 220}>
                      <Button
                        variant="outline-espresso"
                        size="md"
                        className="w-full"
                        onClick={() => setSelectedProduct(product)}
                      >
                        View Product
                      </Button>
                    </Reveal>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Demo Product Preview Modal */}
      <Modal
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        eyebrow={
          selectedProduct
            ? `Sample Product · ${selectedProduct.categoryLabel}`
            : undefined
        }
        title={selectedProduct?.name ?? ""}
        maxWidthClass="max-w-3xl"
      >
        {selectedProduct ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="md:col-span-5 relative aspect-[3/4] w-full overflow-hidden bg-cream border border-blush/50">
              <Image
                src={selectedProduct.images[0].src}
                alt={selectedProduct.images[0].alt}
                fill
                quality={85}
                sizes="(max-width: 767px) 100vw, 320px"
                className="object-cover object-top"
              />
            </div>

            <div className="md:col-span-7 space-y-5">
              <div className="inline-flex items-center border border-kahel/40 bg-cream px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-kahel">
                Demonstration Preview · Not Available for Purchase
              </div>

              <p className="text-sm leading-relaxed text-espresso/85">
                {selectedProduct.description}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-blush/40 py-4 text-xs">
                <div>
                  <dt className="uppercase tracking-[0.18em] text-espresso/60 mb-1">
                    Pricing Status
                  </dt>
                  <dd className="font-semibold text-espresso">
                    {selectedProduct.priceLabel}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.18em] text-espresso/60 mb-1">
                    Classification (Sample)
                  </dt>
                  <dd className="font-semibold text-espresso capitalize">
                    {selectedProduct.fulfillmentType.replace("-", " ")}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.18em] text-espresso/60 mb-1.5">
                    Sample Sizes
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {selectedProduct.availableSizes.map((size) => (
                      <span
                        key={size}
                        className="border border-blush/70 bg-white px-2.5 py-1 text-[11px] font-medium text-espresso"
                      >
                        {size}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.18em] text-espresso/60 mb-1.5">
                    Sample Palette
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {selectedProduct.availableColors.map((color) => (
                      <span
                        key={color.name}
                        className="inline-flex items-center gap-1.5 text-[11px] text-espresso"
                      >
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 rounded-full border border-espresso/25"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-espresso/70">
                  Full product pages and availability will launch soon.
                </p>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setSelectedProduct(null)}
                >
                  Close Preview
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
