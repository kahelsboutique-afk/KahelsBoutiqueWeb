import type { ProductImage } from "@/types/catalog";

/**
 * Centralized media manifest for Kahel's Boutique.
 * Replace any local file in `public/images/kahels/` or update the `src` path here
 * to swap placeholder photography with real boutique shoots across the entire site.
 */
export const BOUTIQUE_MEDIA = {
  logoDark: {
    id: "logo-dark",
    src: "/images/kahels-logo-dark.png",
    alt: "Kahel's Boutique — Est. 2024",
  },
  logoLight: {
    id: "logo-light",
    src: "/images/kahels-logo-light.png",
    alt: "Kahel's Boutique — Est. 2024",
  },
  heroVideo: {
    id: "hero-video",
    src: "/videos/HomePage1.mp4",
    alt: "Young girl smiling and gently swaying in a sky-blue layered tulle princess gown with silver lace trim and bow headband",
  },
  heroDesktop: {
    id: "hero-desktop",
    src: "/images/kahels/hero-editorial.jpg",
    alt: "Young girl wearing a warm-cream and soft-blush embroidered tulle gown in a sunlit heritage salon",
    objectPosition: "object-[72%_20%]",
    isPrimary: true,
  },
  heroMobile: {
    id: "hero-mobile",
    src: "/images/kahels/hero-mobile-portrait.jpg",
    alt: "Portrait of a young girl in an heirloom ivory and soft-blush embroidered children's gown",
    objectPosition: "object-top",
    isPrimary: true,
  },
  collections: {
    princess: {
      id: "collection-princess",
      src: "/images/kahels/collection-princess.jpg",
      alt: "Young girl in a champagne-cream and soft-blush layered tulle princess ballgown with floral bodice embroidery",
      objectPosition: "object-[center_15%]",
      isPrimary: true,
    },
    filipiniana: {
      id: "collection-filipiniana",
      src: "/images/kahels/collection-filipiniana.jpg",
      alt: "Young Filipino girl wearing an ivory piña-organza children's Filipiniana terno dress with butterfly sleeves and calado embroidery",
      objectPosition: "object-[center_15%]",
      isPrimary: true,
    },
    birthday: {
      id: "collection-birthday",
      src: "/images/kahels/collection-birthday.jpg",
      alt: "Editorial lookbook view of a soft-blush silk organza celebration dress with mother-of-pearl buttons and cascading cream tulle",
      objectPosition: "object-[center_15%]",
      isPrimary: true,
    },
    occasion: {
      id: "collection-occasion",
      src: "/images/kahels/collection-occasion.jpg",
      alt: "Close-up editorial study of an ivory piña-organza formal occasion gown featuring sculpted butterfly sleeves and floral embroidery",
      objectPosition: "object-[center_15%]",
      isPrimary: true,
    },
  },
  campaign: {
    id: "campaign-moments",
    src: "/images/kahels/campaign-moments.jpg",
    alt: "Editorial campaign diptych pairing a children's ivory Filipiniana terno dress and a blush-cream embroidered tulle princess gown",
    objectPosition: "object-center",
    isPrimary: true,
  },
  craftsmanship: {
    embroideryLace: {
      id: "craft-embroidery-lace",
      src: "/images/kahels/craft-embroidery-lace.jpg",
      alt: "Macro detail of intricate ivory and soft-blush floral embroidery and scalloped tulle flutter sleeves on a children's gown bodice",
      objectPosition: "object-center",
      isPrimary: true,
    },
    fabricsDetails: {
      id: "craft-fabrics-details",
      src: "/images/kahels/craft-fabrics-details.jpg",
      alt: "Close-up of soft-blush silk organza layers, bridal tulle, mother-of-pearl buttons, and fine French seam finishing",
      objectPosition: "object-center",
      isPrimary: true,
    },
    silhouette: {
      id: "craft-silhouette",
      src: "/images/kahels/craft-silhouette.jpg",
      alt: "Three-quarter studio study of a child's cream formal gown showing graceful skirt drape and tailored butterfly sleeves",
      objectPosition: "object-[center_20%]",
      isPrimary: true,
    },
  },
  products: {
    princessDemo: {
      id: "product-princess-demo",
      src: "/images/kahels/product-princess-demo.jpg",
      alt: "Sample lookbook view of the Ivory Blossom Princess Gown on a young girl against a warm cream backdrop",
      objectPosition: "object-top",
      isPrimary: true,
    },
    filipinianaDemo: {
      id: "product-filipiniana-demo",
      src: "/images/kahels/product-filipiniana-demo.jpg",
      alt: "Sample lookbook view of the Hiraya Modern Filipiniana Terno for girls with sheer butterfly sleeves",
      objectPosition: "object-top",
      isPrimary: true,
    },
    birthdayDemo: {
      id: "product-birthday-demo",
      src: "/images/kahels/product-birthday-demo.jpg",
      alt: "Sample lookbook view of the Clara soft-blush silk organza dress featuring pintuck bodice details and mother-of-pearl buttons",
      objectPosition: "object-top",
      isPrimary: true,
    },
    flowergirlDemo: {
      id: "product-flowergirl-demo",
      src: "/images/kahels/product-flowergirl-demo.jpg",
      alt: "Sample lookbook study of the Aurelia floral embroidered bodice and flowing cream tulle flower girl skirt",
      objectPosition: "object-top",
      isPrimary: true,
    },
  },
  features: {
    organza: {
      id: "feature-organza",
      src: "/images/features/organza.png",
      alt: "Baby girl wearing a soft pink ruffled organza gown alongside a close-up fabric detail showing breathable, featherlight organza weave",
      objectPosition: "object-[center_22%]",
      isPrimary: true,
    },
    headband: {
      id: "feature-headband",
      src: "/images/features/Headband.png",
      alt: "Coordinating satin-wrapped elastic headband featuring a sky-blue bow, delicate pink-and-ivory floral lace, and pearlized center accents",
      objectPosition: "object-[center_38%]",
      isPrimary: true,
    },
  },
  filipinianaFeature: {
    id: "filipiniana-feature",
    src: "/images/kahels/brand-story.jpg",
    alt: "Young Filipino girl wearing an authentic ivory piña-organza Filipiniana terno dress with sculpted butterfly sleeves beside heritage capiz windows",
    objectPosition: "object-[center_18%]",
    isPrimary: true,
  },
  brandStory: {
    id: "brand-story",
    src: "/images/kahels/brand-story-atelier.jpg",
    alt: "Editorial atelier diptych pairing soft-blush silk organza pintuck tailoring with hand-embroidered ivory piña-organza Filipiniana detail",
    objectPosition: "object-center",
    isPrimary: true,
  },
} satisfies Record<string, ProductImage | Record<string, ProductImage>>;
