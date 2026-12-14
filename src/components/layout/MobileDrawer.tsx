"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { BRAND_IDENTITY, type NavItem } from "@/data/homepage";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ShopLinksList } from "@/components/ui/ShopLinksList";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

export function MobileDrawer({ isOpen, onClose, navItems }: MobileDrawerProps) {
  const [shopLinksOpen, setShopLinksOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    setShopLinksOpen(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 xl:hidden flex bg-espresso-deep/60 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="w-full max-w-xs sm:max-w-sm h-full bg-cream text-espresso flex flex-col justify-between overflow-y-auto shadow-2xl border-r border-blush/50"
      >
        <div>
          <div className="flex items-center justify-between px-6 py-4 border-b border-blush/40">
            <a
              href="#hero"
              onClick={handleClose}
              aria-label="Kahel's Boutique"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kahel"
            >
              <BrandLogo tone="dark" eager className="h-12 w-auto" />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center text-espresso hover:text-kahel transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Primary mobile navigation" className="px-6 py-6">
            <ul className="flex flex-col divide-y divide-blush/35">
              {navItems.map((item) =>
                item.kind === "shop-links" ? (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => setShopLinksOpen((open) => !open)}
                      aria-expanded={shopLinksOpen}
                      aria-controls="mobile-shop-links-panel"
                      className="flex w-full min-h-[48px] items-center justify-between py-2.5 text-sm uppercase tracking-[0.16em] font-medium text-espresso hover:text-kahel transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          shopLinksOpen ? "rotate-180 text-kahel" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {shopLinksOpen ? (
                      <div id="mobile-shop-links-panel">
                        <ShopLinksList
                          variant="drawer"
                          onSelectLink={handleClose}
                        />
                      </div>
                    ) : null}
                  </li>
                ) : (
                  <li key={item.label}>
                    <a
                      href={item.href ?? "#"}
                      onClick={handleClose}
                      className="flex min-h-[48px] items-center justify-between py-2.5 text-sm uppercase tracking-[0.16em] font-medium text-espresso hover:text-kahel transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel"
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>

        <div className="px-6 py-6 border-t border-blush/40 bg-ivory/60">
          <p className="text-[11px] uppercase tracking-[0.2em] text-kahel font-semibold mb-1.5">
            {BRAND_IDENTITY.tagline}
          </p>
          <p className="text-xs leading-relaxed text-espresso/80">
            Timeless children&apos;s gowns, Filipiniana, and special occasion dresses.
          </p>
        </div>
      </div>
    </div>
  );
}
