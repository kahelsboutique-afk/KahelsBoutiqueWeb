import { ANNOUNCEMENT_TEXT } from "@/data/homepage";

export function AnnouncementBar() {
  return (
    <div
      role="region"
      aria-label="Boutique announcement"
      className="bg-espresso text-cream border-b border-espresso-deep/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 text-center">
        <p className="text-[11px] sm:text-xs tracking-[0.14em] uppercase font-medium text-cream/95 leading-snug">
          {ANNOUNCEMENT_TEXT}
        </p>
      </div>
    </div>
  );
}
