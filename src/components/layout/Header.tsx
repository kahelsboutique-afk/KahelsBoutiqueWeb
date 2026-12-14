"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, ShoppingBag } from "lucide-react";
import { NAV_ITEMS } from "@/data/homepage";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Modal } from "@/components/ui/Modal";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { ShopLinksList } from "@/components/ui/ShopLinksList";

type HeaderSheet = "search" | "bag" | null;

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSheet, setActiveSheet] = useState<HeaderSheet>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const shopMenuRef = useRef<HTMLLIElement>(null);
  const shopButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!shopMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        shopMenuRef.current &&
        !shopMenuRef.current.contains(event.target as Node)
      ) {
        setShopMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setShopMenuOpen(false);
        shopButtonRef.current?.focus();
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [shopMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-blush/45">
        <ScrollProgressBar />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-[80px_1fr_80px] sm:grid-cols-[96px_1fr_96px] xl:grid-cols-[auto_1fr_auto] h-16 sm:h-[84px] xl:h-[88px] items-center gap-2 xl:gap-8">
            {/* Mobile & Tablet Drawer Toggle */}
            <div className="flex items-center justify-start xl:hidden">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-navigation-drawer"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center text-espresso hover:text-kahel transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Official Boutique Logo */}
            <div className="justify-self-center xl:justify-self-start flex items-center gap-6 min-w-0">
              <a
                href="#hero"
                aria-label="Kahel's Boutique — Back to top"
                className="group inline-flex items-center transition-transform duration-300 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kahel"
              >
                <BrandLogo
                  tone="dark"
                  eager
                  className="h-12 sm:h-16 xl:h-[68px] w-auto"
                />
              </a>
              <span
                aria-hidden="true"
                className="hidden xl:block h-8 w-px bg-blush/55"
              />
            </div>

            {/* Desktop Primary Navigation (Centered in remaining space) */}
            <nav aria-label="Primary navigation" className="hidden xl:flex items-center justify-self-center">
              <ul className="flex items-center gap-6 2xl:gap-7">
                {NAV_ITEMS.map((item) =>
                  item.kind === "shop-links" ? (
                    <li key={item.label} ref={shopMenuRef} className="relative">
                      <button
                        ref={shopButtonRef}
                        type="button"
                        onClick={() => setShopMenuOpen((open) => !open)}
                        aria-expanded={shopMenuOpen}
                        aria-haspopup="true"
                        aria-controls="header-shop-links-menu"
                        className={`relative inline-flex items-center gap-1.5 py-2 text-xs uppercase tracking-[0.14em] font-medium transition-colors whitespace-nowrap after:absolute after:left-0 after:bottom-0 after:h-px after:bg-kahel after:transition-all after:duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kahel cursor-pointer ${
                          shopMenuOpen
                            ? "text-kahel after:w-full"
                            : "text-espresso/90 hover:text-kahel after:w-0 hover:after:w-full"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            shopMenuOpen ? "rotate-180 text-kahel" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {shopMenuOpen ? (
                        <div
                          id="header-shop-links-menu"
                          role="region"
                          aria-label="Official online store links"
                          className="absolute left-0 top-full mt-3 w-[340px] border border-blush/70 bg-ivory p-4 shadow-xl"
                        >
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-kahel mb-2.5">
                            Shop Official Stores
                          </p>
                          <ShopLinksList
                            variant="dropdown"
                            onSelectLink={() => setShopMenuOpen(false)}
                          />
                        </div>
                      ) : null}
                    </li>
                  ) : (
                    <li key={item.label}>
                      <a
                        href={item.href ?? "#"}
                        className="relative py-2 text-xs uppercase tracking-[0.14em] font-medium text-espresso/90 hover:text-kahel transition-colors whitespace-nowrap after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-kahel after:transition-all after:duration-300 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kahel"
                      >
                        {item.label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </nav>

            {/* Utility Icons (Consistent Search & Bag Alignment) */}
            <div className="flex items-center justify-end gap-0 sm:gap-1.5 justify-self-end">
              <button
                type="button"
                onClick={() => setActiveSheet("search")}
                aria-label="Search boutique catalog preview"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center text-espresso hover:text-kahel transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel cursor-pointer"
              >
                <Search className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" strokeWidth={1.65} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSheet("bag")}
                aria-label="Shopping bag preview"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center text-espresso hover:text-kahel transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel cursor-pointer"
              >
                <ShoppingBag className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" strokeWidth={1.65} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navItems={NAV_ITEMS}
      />

      {/* Search Preview Modal */}
      <Modal
        isOpen={activeSheet === "search"}
        onClose={() => setActiveSheet(null)}
        eyebrow="Catalog Preview"
        title="Search Kahel's Boutique"
        maxWidthClass="max-w-lg"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="space-y-4"
        >
          <div>
            <label htmlFor="boutique-search-input" className="sr-only">
              Search collections or dress styles
            </label>
            <input
              id="boutique-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Explore Princess Gowns, Filipiniana, Birthday Dresses..."
              className="w-full min-h-[46px] bg-white border border-blush px-4 py-2.5 text-sm text-espresso placeholder:text-espresso/45 focus:outline-none focus:border-kahel"
            />
          </div>
          <p className="text-xs leading-relaxed text-espresso/75">
            Live catalog search will activate once the full Kahel&apos;s Boutique collection pages launch. Meanwhile, jump directly to a showcase section below:
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { label: "Featured Collections", href: "#collections" },
              { label: "Filipiniana", href: "#collection-filipiniana" },
              { label: "Craftsmanship", href: "#craftsmanship" },
              { label: "Best Sellers (Demo)", href: "#best-sellers" },
            ].map((shortcut) => (
              <a
                key={shortcut.label}
                href={shortcut.href}
                onClick={() => setActiveSheet(null)}
                className="inline-flex min-h-[38px] items-center border border-blush/80 bg-cream/60 px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] text-espresso hover:border-kahel hover:text-kahel transition-colors"
              >
                {shortcut.label}
              </a>
            ))}
          </div>
        </form>
      </Modal>

      {/* Shopping Bag & Official Store Links Modal */}
      <Modal
        isOpen={activeSheet === "bag"}
        onClose={() => setActiveSheet(null)}
        eyebrow="Shop Kahel's Boutique"
        title="Shop Our Official Stores"
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-5 text-sm leading-relaxed text-espresso/85">
          <p>
            Direct website checkout is launching soon. Meanwhile, you can browse and place orders through our official{" "}
            <strong className="font-semibold text-espresso">Shopee</strong> and{" "}
            <strong className="font-semibold text-espresso">TikTok Shop</strong> storefronts below:
          </p>
          <ShopLinksList
            variant="modal"
            onSelectLink={() => setActiveSheet(null)}
          />
          <div className="pt-1 flex flex-wrap items-center justify-between gap-3 border-t border-blush/40">
            <p className="text-xs text-espresso/70">
              Want early access to upcoming website drops?
            </p>
            <a
              href="#newsletter"
              onClick={() => setActiveSheet(null)}
              className="inline-flex min-h-[40px] items-center justify-center border border-espresso/40 px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-medium text-espresso hover:border-espresso hover:bg-espresso hover:text-cream transition-colors"
            >
              Join Launch Updates
            </a>
          </div>
        </div>
      </Modal>
    </>
  );
}
