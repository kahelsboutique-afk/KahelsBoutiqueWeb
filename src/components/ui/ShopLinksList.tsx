import { ExternalLink } from "lucide-react";
import { SHOP_LINKS, type ShopLinkItem } from "@/data/homepage";

export type ShopLinksVariant = "dropdown" | "drawer" | "modal";

interface ShopLinksListProps {
  variant?: ShopLinksVariant;
  onSelectLink?: () => void;
}

const CONTAINER_STYLES: Record<ShopLinksVariant, string> = {
  dropdown: "flex flex-col gap-2",
  drawer: "flex flex-col gap-2.5 pt-1 pb-3",
  modal: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
};

const CARD_STYLES: Record<ShopLinksVariant, string> = {
  dropdown:
    "group flex items-center gap-3.5 border border-blush/55 bg-white/90 px-3.5 py-3 text-left transition-all duration-200 hover:border-kahel hover:bg-cream/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel",
  drawer:
    "group flex items-center gap-3 border border-blush/60 bg-ivory px-3.5 py-3 min-h-[52px] text-left transition-colors hover:border-kahel hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel",
  modal:
    "group flex flex-col justify-between gap-4 border border-blush/70 bg-white p-4 sm:p-5 text-left transition-all duration-200 hover:border-kahel hover:bg-cream/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel",
};

function PlatformBadge({ id }: { id: ShopLinkItem["id"] }) {
  if (id === "shopee") {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#EE4D2D]/25 bg-[#EE4D2D]/10 text-[#C83B1E]"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 7h12l-1 13H7L6 7Z" />
          <path d="M9 7a3 3 0 0 1 6 0" />
          <path d="M10.2 12.4c0-.9.8-1.4 1.8-1.4s1.7.5 1.7 1.3c0 1.6-3.5.9-3.5 2.7 0 .8.8 1.4 1.8 1.4s1.8-.5 1.8-1.3" />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-espresso/20 bg-espresso/8 text-espresso"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4v10.2a3.5 3.5 0 1 1-2.8-3.4" />
        <path d="M14 4c1 2.2 2.9 3.6 5.2 3.8" />
      </svg>
    </span>
  );
}

/**
 * Shared editorial storefront link list for Shopee and TikTok Shop.
 */
export function ShopLinksList({
  variant = "dropdown",
  onSelectLink,
}: ShopLinksListProps) {
  const isModal = variant === "modal";

  return (
    <div className={CONTAINER_STYLES[variant]}>
      {SHOP_LINKS.map((store) => (
        <a
          key={store.id}
          href={store.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSelectLink}
          className={CARD_STYLES[variant]}
        >
          {isModal ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <PlatformBadge id={store.id} />
                <ExternalLink
                  className="h-4 w-4 text-espresso/50 group-hover:text-kahel transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold tracking-wide text-espresso group-hover:text-kahel transition-colors">
                  {store.name}
                </p>
                <p className="text-xs leading-relaxed text-espresso/70">
                  {store.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-kahel">
                <span>{store.ctaLabel}</span>
              </span>
            </>
          ) : (
            <>
              <PlatformBadge id={store.id} />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-espresso group-hover:text-kahel transition-colors">
                  {store.name}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-espresso/70">
                  {store.description}
                </p>
              </div>
              <ExternalLink
                className="h-4 w-4 shrink-0 text-espresso/45 group-hover:text-kahel transition-colors"
                aria-hidden="true"
              />
            </>
          )}
        </a>
      ))}
    </div>
  );
}
