import { Hero } from "@/components/sections/Hero";
import { FourS } from "@/components/sections/home/FourS";
import { SolutionsSection } from "@/components/sections/home/SolutionsSection";
import { DataCentreStory } from "@/components/sections/home/DataCentreStory";
import { ProductsSection } from "@/components/sections/home/ProductsSection";
import { WhyVir } from "@/components/sections/home/WhyVir";
import { BrandsMarquee } from "@/components/sections/home/BrandsMarquee";
import { FounderBand } from "@/components/sections/home/FounderBand";
import { ContactSection } from "@/components/sections/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FourS />
      <SolutionsSection />
      <DataCentreStory />
      <ProductsSection />
      <WhyVir />
      <BrandsMarquee />
      <FounderBand />
      <ContactSection />
    </>
  );
}
