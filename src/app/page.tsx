import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BestSellersSection } from "@/components/sections/BestSellersSection";
import { BrandStorySection } from "@/components/sections/BrandStorySection";
import { CraftsmanshipSection } from "@/components/sections/CraftsmanshipSection";
import { FeatureShowcaseSection } from "@/components/sections/FeatureShowcaseSection";
import { FeaturedCampaign } from "@/components/sections/FeaturedCampaign";
import { FeaturedCollections } from "@/components/sections/FeaturedCollections";
import { FilipinianaFeatureSection } from "@/components/sections/FilipinianaFeatureSection";
import { HeroSection } from "@/components/sections/HeroSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-espresso">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-espresso focus:text-cream focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
      >
        Skip to content
      </a>

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <FeatureShowcaseSection />
        <FeaturedCollections />
        <FeaturedCampaign />
        <FilipinianaFeatureSection />
        <CraftsmanshipSection />
        <BestSellersSection />
        <BrandStorySection />
      </main>

      <Footer />
    </div>
  );
}
