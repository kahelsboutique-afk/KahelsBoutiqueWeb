import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kahel's Boutique | Timeless Children's Gowns & Filipiniana",
  description:
    "Discover heirloom children's gowns, princess dresses, modern Filipiniana, flower girl dresses, and special occasion wear crafted with love at Kahel's Boutique.",
  keywords: [
    "Kahel's Boutique",
    "children's gowns",
    "kids Filipiniana",
    "princess dresses",
    "flower girl dresses",
    "birthday gowns",
    "children's formal wear",
  ],
  openGraph: {
    title: "Kahel's Boutique | Timeless Children's Gowns & Filipiniana",
    description:
      "Every little girl deserves her special moment. Explore heirloom children's gowns, Filipiniana, and celebration dresses.",
    type: "website",
    locale: "en_PH",
    siteName: "Kahel's Boutique",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-espresso selection:bg-blush/40 selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
