"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { BRAND_IDENTITY, CONTACT_INFO, FOOTER_INFO_SHEETS, NAV_ITEMS, SHOP_LINKS, type FooterInfoSheet } from "@/data/homepage";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { ShopLinksList } from "@/components/ui/ShopLinksList";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeSheet, setActiveSheet] = useState<FooterInfoSheet | null>(null);
  const [shopModalOpen, setShopModalOpen] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      <footer id="footer" className="scroll-mt-20 bg-espresso text-cream border-t border-espresso-deep">
        {/* Newsletter Band */}
        <section
          id="newsletter"
          aria-labelledby="newsletter-heading"
          className="scroll-mt-20 border-b border-cream/15"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <Reveal variant="up" delayMs={0}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-blush mb-3">
                    The Boutique Journal
                  </p>
                </Reveal>
                <Reveal variant="headline" delayMs={90}>
                  <h2
                    id="newsletter-heading"
                    className="font-serif text-3xl sm:text-4xl font-normal text-white leading-tight"
                  >
                    Be the First to Hear About Our Upcoming Collections.
                  </h2>
                </Reveal>
                <Reveal variant="up" delayMs={170}>
                  <p className="mt-3 text-sm sm:text-base text-cream/80 max-w-xl leading-relaxed">
                    Receive quiet previews of new Filipiniana releases, celebration gowns, and official boutique launch announcements.
                  </p>
                </Reveal>
              </div>

              <div className="lg:col-span-6">
                <Reveal variant="button" delayMs={140}>
                {subscribed ? (
                  <div
                    role="status"
                    className="flex items-start gap-3 border border-blush/40 bg-espresso-deep/70 p-5 text-cream"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-blush shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm leading-relaxed">
                      <p className="font-medium text-white">
                        Thank you for your interest in Kahel&apos;s Boutique.
                      </p>
                      <p className="mt-1 text-cream/75 text-xs">
                        This is a homepage preview form—live newsletter enrollment will connect in our next launch phase.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <label htmlFor="footer-newsletter-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="footer-newsletter-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="flex-1 min-h-[48px] bg-espresso-deep/60 border border-blush/45 px-4 py-3 text-sm text-white placeholder:text-cream/55 focus:outline-none focus:border-blush"
                      />
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-kahel px-7 py-3 text-xs uppercase tracking-[0.2em] font-medium text-white hover:bg-kahel-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush cursor-pointer whitespace-nowrap"
                      >
                        <span>Subscribe</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-[11px] text-cream/65">
                      Newsletter preview design — no automated emails are sent during this phase.
                    </p>
                  </form>
                )}
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Main Footer Columns */}
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="space-y-3">
                <a
                  href="#hero"
                  aria-label="Kahel's Boutique — Back to top"
                  className="inline-flex items-center transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blush"
                >
                  <BrandLogo tone="light" className="h-20 sm:h-24 w-auto" />
                </a>
                <p className="font-serif italic text-base text-cream/90">
                  {BRAND_IDENTITY.tagline}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-cream/75 max-w-sm">
                Celebrating childhood milestones with thoughtfully tailored princess gowns, modern Filipiniana, birthday dresses, and formal occasion wear.
              </p>

              {/* Official Online Stores */}
              <div className="pt-2">
                <p className="text-[11px] uppercase tracking-[0.2em] text-blush mb-3">
                  Official Stores
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {SHOP_LINKS.map((store) => (
                    <a
                      key={store.id}
                      href={store.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 px-3.5 items-center gap-2 border border-blush/50 bg-espresso-deep/40 text-xs tracking-[0.14em] uppercase font-medium text-cream hover:border-blush hover:bg-kahel hover:text-white transition-colors"
                    >
                      <span>{store.shortLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Social Media Placeholders */}
              <div className="pt-1">
                <p className="text-[11px] uppercase tracking-[0.2em] text-blush mb-3">
                  Follow Us (Coming Soon)
                </p>
                <div className="flex items-center gap-3">
                  {[
                    { label: "Instagram (Placeholder)", short: "IG" },
                    { label: "Facebook (Placeholder)", short: "FB" },
                    { label: "Pinterest (Placeholder)", short: "PIN" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href="#footer"
                      aria-label={social.label}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveSheet(FOOTER_INFO_SHEETS.assistance);
                      }}
                      className="inline-flex h-10 min-w-[44px] px-3 items-center justify-center border border-cream/25 text-[11px] tracking-[0.16em] font-medium text-cream/85 hover:border-blush hover:text-white transition-colors"
                    >
                      <span>{social.short}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-blush mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-cream/80">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    {item.kind === "shop-links" ? (
                      <button
                        type="button"
                        onClick={() => setShopModalOpen(true)}
                        className="inline-flex py-1 text-left hover:text-white transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ) : (
                      <a
                        href={item.href ?? "#"}
                        className="inline-flex py-1 hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Assistance Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-blush mb-4">
                Customer Assistance
              </h3>
              <ul className="space-y-2.5 text-sm text-cream/80">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(FOOTER_INFO_SHEETS.assistance)}
                    className="inline-flex py-1 text-left hover:text-white transition-colors cursor-pointer"
                  >
                    Client Concierge (Placeholder)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(FOOTER_INFO_SHEETS.faqs)}
                    className="inline-flex py-1 text-left hover:text-white transition-colors cursor-pointer"
                  >
                    FAQs (Placeholder)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(FOOTER_INFO_SHEETS.shipping)}
                    className="inline-flex py-1 text-left hover:text-white transition-colors cursor-pointer"
                  >
                    Shipping &amp; Return Policy (Placeholder)
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Information Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-blush mb-4">
                Contact Information
              </h3>
              <ul className="space-y-3 text-sm text-cream/80">
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-blush shrink-0 mt-1" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-blush shrink-0 mt-1" aria-hidden="true" />
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-blush shrink-0 mt-1" aria-hidden="true" />
                  <a
                    href={CONTACT_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex flex-col gap-1 hover:text-white transition-colors"
                  >
                    <span>{CONTACT_INFO.address}</span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-blush group-hover:text-white transition-colors">
                      <span>View on Google Maps</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-12 pt-8 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/65">
            <p>&copy; 2026 Kahel&apos;s Boutique. All rights reserved.</p>
            <p className="text-center sm:text-right">
              Homepage Showcase Phase · Sample products shown are not yet for sale.
            </p>
          </div>
        </div>
      </footer>

      <Modal
        isOpen={activeSheet !== null}
        onClose={() => setActiveSheet(null)}
        eyebrow={activeSheet?.subtitle}
        title={activeSheet?.title ?? ""}
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-4 text-sm leading-relaxed text-espresso/85">
          {activeSheet?.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </Modal>

      <Modal
        isOpen={shopModalOpen}
        onClose={() => setShopModalOpen(false)}
        eyebrow="Official Online Stores"
        title="Shop Kahel's Boutique"
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-4 text-sm leading-relaxed text-espresso/85">
          <p>
            Choose your preferred platform below to browse and order from Kahel&apos;s Boutique:
          </p>
          <ShopLinksList
            variant="modal"
            onSelectLink={() => setShopModalOpen(false)}
          />
        </div>
      </Modal>
    </>
  );
}
