export type FulfillmentType = "ready-made" | "made-to-order";

export type PublicationStatus = "draft" | "published" | "archived" | "demo";

export interface ProductImage {
  id: string;
  src: string;
  alt: string;
  objectPosition?: string;
  isPrimary?: boolean;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: ProductImage;
  href: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  categorySlug: string;
  categoryLabel: string;
  price: number | null;
  salePrice: number | null;
  priceLabel: string;
  images: ProductImage[];
  availableSizes: string[];
  sizesLabel: string;
  availableColors: ProductColor[];
  fulfillmentType: FulfillmentType;
  inventoryQuantity: number | null;
  status: PublicationStatus;
}
