import { BOUTIQUE_MEDIA } from "@/data/media";
import type { Collection, Product, ProductImage } from "@/types/catalog";

export interface NavItem {
  label: string;
  href?: string;
  kind?: "anchor" | "shop-links";
}

export interface ShopLinkItem {
  id: "shopee" | "tiktok";
  name: string;
  shortLabel: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export type FeatureShowcaseTheme = "rose" | "slate" | "espresso";

export interface FeatureShowcaseItem {
  id: string;
  title: string;
  description: string;
  specs: string[];
  theme: FeatureShowcaseTheme;
  image: ProductImage;
}

export interface CraftsmanshipChapter {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: (typeof BOUTIQUE_MEDIA.craftsmanship)[keyof typeof BOUTIQUE_MEDIA.craftsmanship];
  imagePosition: "left" | "right";
}

export interface FooterInfoSheet {
  id: string;
  title: string;
  subtitle: string;
  body: string[];
}

export const BRAND_IDENTITY = {
  wordmark: "Kahel's Boutique",
  subtitle: "Children's Couture",
  tagline: "Little Moments. Beautifully Dressed.",
};

export const CONTACT_INFO = {
  email: "kahelsboutique@gmail.com",
  phoneDisplay: "0915 905 6517",
  phoneHref: "tel:+639159056517",
  address: "D.Cruz, Hulo Street, Bagong Barrio, Pandi, 3014 Bulacan",
  mapUrl: "https://maps.app.goo.gl/gEWhCqvU6USiRTs49",
};

export const ANNOUNCEMENT_TEXT =
  "Welcome to Kahel's Boutique — Celebrating Little Moments in Beautiful Dresses.";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#hero", kind: "anchor" },
  { label: "Shop Link", kind: "shop-links" },
  { label: "Kids' Gowns", href: "#collections", kind: "anchor" },
  { label: "Filipiniana", href: "#filipiniana-heritage", kind: "anchor" },
  { label: "Special Occasions", href: "#collection-special-occasion", kind: "anchor" },
  { label: "About Us", href: "#brand-story", kind: "anchor" },
  { label: "Contact", href: "#footer", kind: "anchor" },
];

export const SHOP_LINKS: ShopLinkItem[] = [
  {
    id: "shopee",
    name: "Shopee Official Store",
    shortLabel: "Shopee",
    description: "Browse available gowns & order via Shopee PH",
    ctaLabel: "Open Shopee",
    href: "https://ph.shp.ee/rbVgn26K",
  },
  {
    id: "tiktok",
    name: "TikTok Shop",
    shortLabel: "TikTok Shop",
    description: "Watch dress showcases & shop on TikTok",
    ctaLabel: "Open TikTok Shop",
    href: "https://vt.tiktok.com/ZSGD1kdfp/?page=TikTokShop",
  },
];

export const HERO_CONTENT = {
  eyebrow: "Little Moments. Beautifully Dressed.",
  pillars: "Princess Gowns · Filipiniana · Children's Formal Wear",
  headline: "Every Little Girl Deserves Her Special Moment.",
  supportingText:
    "Discover timeless gowns, beautiful Filipiniana, and thoughtfully designed dresses for life's most unforgettable celebrations.",
  primaryCta: { label: "SHOP COLLECTION", href: "#collections" },
  secondaryCta: { label: "EXPLORE FILIPINIANA", href: "#filipiniana-heritage" },
};

export const FILIPINIANA_FEATURE = {
  eyebrow: "Filipiniana Heritage Editorial",
  headline: "Elegance Rooted in Heritage.",
  description:
    "Celebrate Filipino tradition through beautifully crafted Filipiniana dresses for the little moments that become lifelong memories.",
  details: [
    "Sculpted Butterfly Sleeves",
    "Luminous Piña-Inspired Organza",
    "Delicate Heritage Embroidery",
  ],
  cta: { label: "EXPLORE FILIPINIANA", href: "#collection-filipiniana" },
  image: BOUTIQUE_MEDIA.filipinianaFeature,
};

export const FEATURE_SHOWCASE_HEADER = {
  eyebrow: "Inside Every Gown",
  title: "Crafted in Every Layer.",
};

export const DRESS_FEATURE_SHOWCASE: FeatureShowcaseItem[] = [
  {
    id: "feat-organza",
    title: "Soft & Cool Organza Fabric",
    description:
      "Crafted with featherlight, breathable organza that stays cool and gentle against delicate skin—safe, airy, and comfortable for babies and toddlers all celebration long.",
    specs: ["Soft & Cool", "Safe for Babies", "Breathable Organza"],
    theme: "rose",
    image: BOUTIQUE_MEDIA.features.organza,
  },
  {
    id: "feat-headband",
    title: "Free Matching Headband",
    description:
      "Every featured ensemble pairs with a soft satin-wrapped elastic headband crowned with a delicate floral lace and pearlized bow—gentle on little heads and photo-ready out of the box.",
    specs: ["Soft Satin Band", "Pearl & Lace Bow", "Included Free"],
    theme: "slate",
    image: BOUTIQUE_MEDIA.features.headband,
  },
  {
    id: "feat-embroidery",
    title: "Hand-Guided Lace & Embroidery",
    description:
      "Delicate botanical motifs, scalloped lace trims, and heritage Filipiniana calado-inspired needlework give each bodice an heirloom finish.",
    specs: ["Floral Appliqué", "Delicate Lace", "Heirloom Craft"],
    theme: "espresso",
    image: BOUTIQUE_MEDIA.craftsmanship.embroideryLace,
  },
  {
    id: "feat-closure",
    title: "Tailored Fit & Pearlized Closure",
    description:
      "Thoughtful back closures with covered mother-of-pearl buttons and adjustable satin waist sashes allow comfortable dressing and room to grow.",
    specs: ["Pearlized Buttons", "Adjustable Sash", "Easy Dressing"],
    theme: "espresso",
    image: BOUTIQUE_MEDIA.craftsmanship.silhouette,
  },
  {
    id: "feat-lining",
    title: "Breathable Cotton-Voile Lining",
    description:
      "Every dress finishes inside with a soft, breathable cotton-voile lining and smooth seams—keeping babies and young girls comfortable without itch or stiffness.",
    specs: ["Soft Inner Lining", "Smooth Seams", "All-Day Comfort"],
    theme: "espresso",
    image: BOUTIQUE_MEDIA.craftsmanship.fabricsDetails,
  },
];

export const FEATURED_COLLECTIONS: Collection[] = [
  {
    id: "col-princess",
    slug: "little-princess",
    name: "The Little Princess Collection",
    tagline: "Airy Tulle & Keepsake Bodices",
    description:
      "Luminous layered skirts and soft, breathable linings crafted so she can twirl comfortably through every milestone.",
    image: BOUTIQUE_MEDIA.collections.princess,
    href: "#best-sellers",
  },
  {
    id: "col-filipiniana",
    slug: "filipiniana",
    name: "Filipiniana Collection",
    tagline: "Modern Heritage Terno & Maria Clara",
    description:
      "Graceful butterfly sleeves, sheer piña-inspired organza, and delicate embroidery honoring Filipino craftsmanship.",
    image: BOUTIQUE_MEDIA.collections.filipiniana,
    href: "#best-sellers",
  },
  {
    id: "col-birthday",
    slug: "birthday",
    name: "Birthday Collection",
    tagline: "Made for First Candles & Celebrations",
    description:
      "Refined silhouettes in warm cream and soft blush hues designed to shine in family portraits and joyful gatherings.",
    image: BOUTIQUE_MEDIA.collections.birthday,
    href: "#best-sellers",
  },
  {
    id: "col-special-occasion",
    slug: "special-occasion",
    name: "Special Occasion Collection",
    tagline: "Flower Girl & Formal Moments",
    description:
      "Poised formal dresses for weddings, baptisms, recitals, and cherished family ceremonies.",
    image: BOUTIQUE_MEDIA.collections.occasion,
    href: "#best-sellers",
  },
];

export const FEATURED_CAMPAIGN = {
  eyebrow: "Seasonal Editorial Campaign",
  headline: "Little Moments. Beautiful Memories.",
  description:
    "From the first birthday celebration to unforgettable family occasions, discover dresses made to make every moment special.",
  cta: { label: "DISCOVER THE COLLECTION", href: "#collections" },
  image: BOUTIQUE_MEDIA.campaign,
};

export const CRAFTSMANSHIP_SECTION_HEADER = {
  eyebrow: "Atelier Craftsmanship",
  title: "Designed Close to the Heart, Finished by Hand.",
  subtitle:
    "Every Kahel's Boutique garment begins with gentle textures against young skin and finishes with heirloom detail worthy of saving for generations.",
};

export const CRAFTSMANSHIP_CHAPTERS: CraftsmanshipChapter[] = [
  {
    id: "craft-embroidery",
    eyebrow: "01 · Needle & Thread",
    title: "Intricate Embroidery & Delicate Lace",
    description:
      "Fine botanical motifs and scalloped Chantilly lace are thoughtfully placed along bodices, sleeves, and hems—bringing quiet depth and grace without stiffness or scratchy seams.",
    highlights: ["Intricate embroidery", "Delicate lace"],
    image: BOUTIQUE_MEDIA.craftsmanship.embroideryLace,
    imagePosition: "left",
  },
  {
    id: "craft-fabrics",
    eyebrow: "02 · Tactile Comfort",
    title: "Beautiful Fabrics & Thoughtful Details",
    description:
      "We pair luminous silk-blend organza and bridal-soft tulle with smooth cotton-voile linings, covered pearlized buttons, and gentle French seams built for all-day movement.",
    highlights: ["Beautiful fabrics", "Thoughtful details"],
    image: BOUTIQUE_MEDIA.craftsmanship.fabricsDetails,
    imagePosition: "right",
  },
  {
    id: "craft-silhouettes",
    eyebrow: "03 · Timeless Proportion",
    title: "Elegant Silhouettes Tailored for Childhood",
    description:
      "From sculpted Filipiniana butterfly sleeves to flowing A-line celebration skirts, each cut balances poised editorial structure with effortless comfort for little ones.",
    highlights: ["Elegant silhouettes"],
    image: BOUTIQUE_MEDIA.craftsmanship.silhouette,
    imagePosition: "left",
  },
];

export const DEMO_BEST_SELLERS: Product[] = [
  {
    id: "demo-1",
    name: "Amara Embroidered Princess Gown",
    slug: "amara-embroidered-princess-gown",
    description:
      "A layered champagne-cream tulle silhouette adorned with delicate floral bodice embroidery and soft flutter sleeves. Shown as a demonstration preview piece.",
    categorySlug: "little-princess",
    categoryLabel: "The Little Princess Collection",
    price: null,
    salePrice: null,
    priceLabel: "Price to be announced",
    images: [BOUTIQUE_MEDIA.products.princessDemo],
    availableSizes: ["2Y", "4Y", "6Y", "8Y", "10Y"],
    sizesLabel: "Sample sizes: 2Y – 10Y (Preview)",
    availableColors: [
      { name: "Warm Cream", hex: "#F4E9DF" },
      { name: "Soft Blush", hex: "#D9B7A5" },
    ],
    fulfillmentType: "made-to-order",
    inventoryQuantity: null,
    status: "demo",
  },
  {
    id: "demo-2",
    name: "Hiraya Piña-Organza Filipiniana Terno",
    slug: "hiraya-pina-organza-filipiniana",
    description:
      "An heirloom children's Filipiniana featuring softly structured butterfly sleeves, luminous ivory organza, and warm kahel-toned embroidery. Shown as a demonstration preview piece.",
    categorySlug: "filipiniana",
    categoryLabel: "Filipiniana Collection",
    price: null,
    salePrice: null,
    priceLabel: "Price to be announced",
    images: [BOUTIQUE_MEDIA.products.filipinianaDemo],
    availableSizes: ["3Y", "5Y", "7Y", "9Y"],
    sizesLabel: "Sample sizes: 3Y – 9Y (Preview)",
    availableColors: [
      { name: "Ivory Cream", hex: "#FFFFFF" },
      { name: "Kahel Terracotta Trim", hex: "#A85D32" },
    ],
    fulfillmentType: "made-to-order",
    inventoryQuantity: null,
    status: "demo",
  },
  {
    id: "demo-3",
    name: "Clara Tiered Birthday Organza Gown",
    slug: "clara-tiered-birthday-organza-gown",
    description:
      "Designed for milestone birthdays with airy soft-blush tiers, a pleated sweetheart-inspired neckline, and a hand-tied satin waist sash. Shown as a demonstration preview piece.",
    categorySlug: "birthday",
    categoryLabel: "Birthday Collection",
    price: null,
    salePrice: null,
    priceLabel: "Price to be announced",
    images: [BOUTIQUE_MEDIA.products.birthdayDemo],
    availableSizes: ["1Y", "2Y", "4Y", "6Y", "8Y"],
    sizesLabel: "Sample sizes: 1Y – 8Y (Preview)",
    availableColors: [
      { name: "Soft Blush", hex: "#D9B7A5" },
      { name: "Warm Cream", hex: "#F4E9DF" },
    ],
    fulfillmentType: "ready-made",
    inventoryQuantity: null,
    status: "demo",
  },
  {
    id: "demo-4",
    name: "Aurelia Chantilly Flower Girl Dress",
    slug: "aurelia-chantilly-flower-girl-dress",
    description:
      "Refined ivory satin paired with delicate Chantilly lace, pearlized back buttons, and a poised floor-grazing skirt for formal celebrations. Shown as a demonstration preview piece.",
    categorySlug: "special-occasion",
    categoryLabel: "Special Occasion Collection",
    price: null,
    salePrice: null,
    priceLabel: "Price to be announced",
    images: [BOUTIQUE_MEDIA.products.flowergirlDemo],
    availableSizes: ["2Y", "4Y", "6Y", "8Y", "10Y"],
    sizesLabel: "Sample sizes: 2Y – 10Y (Preview)",
    availableColors: [
      { name: "Pure Ivory", hex: "#FFFFFF" },
      { name: "Warm Cream", hex: "#F4E9DF" },
    ],
    fulfillmentType: "made-to-order",
    inventoryQuantity: null,
    status: "demo",
  },
];

export const BRAND_STORY = {
  eyebrow: "Our Heritage & Promise",
  headline: "Made with Love, Worn with Confidence.",
  paragraphs: [
    "Kahel's Boutique was born from a simple belief: childhood milestones deserve garments crafted with the same warmth, artistry, and care as the memories they hold.",
    "Rooted in Filipino heritage and guided by an international editorial sensibility, our pieces celebrate graceful silhouettes—from classic butterfly-sleeved Filipiniana to heirloom princess and flower girl gowns—always softened for little shoulders and joyful movement.",
    "Every dress is envisioned to help young girls feel poised, cherished, and completely themselves as they step into life's brightest moments.",
  ],
  signature: "Kahel's Boutique Atelier",
  image: BOUTIQUE_MEDIA.brandStory,
};

export const FOOTER_INFO_SHEETS: Record<string, FooterInfoSheet> = {
  faqs: {
    id: "faqs",
    title: "Frequently Asked Questions",
    subtitle: "Placeholder Guide · Full Assistance Launching Soon",
    body: [
      "Detailed sizing charts, made-to-order lead times, and garment care instructions for Kahel's Boutique gowns and Filipiniana dresses will be published here once our full online catalog launches.",
      "Every design prioritizes soft, breathable inner linings so children remain comfortable throughout weddings, birthdays, and formal gatherings.",
    ],
  },
  shipping: {
    id: "shipping",
    title: "Shipping & Returns Policy",
    subtitle: "Placeholder Policy · Details Coming Soon",
    body: [
      "Official domestic and international shipping timelines, protective garment packaging standards, and exchange guidelines are currently being finalized for our storefront launch.",
      "Please join our newsletter in the footer to receive updates when our ordering and delivery policies go live.",
    ],
  },
  assistance: {
    id: "assistance",
    title: "Customer Assistance",
    subtitle: "Boutique Concierge Preview",
    body: [
      "Our dedicated sizing and occasion styling concierge details will appear here once client inquiries open.",
      "For now, explore our upcoming collections and subscribe below to stay informed about our official opening.",
    ],
  },
};
