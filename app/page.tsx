import type { Metadata } from "next";
import { pageSeo } from "@/config/seo";
import { pageMetadata } from "@/lib/seo";
import { businessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { FourS } from "@/components/sections/home/FourS";
import { SolutionsSection } from "@/components/sections/home/SolutionsSection";
import { DataCentreStory } from "@/components/sections/home/DataCentreStory";
import { ProductsSection } from "@/components/sections/home/ProductsSection";
import { WhyVir } from "@/components/sections/home/WhyVir";
import { BrandsMarquee } from "@/components/sections/home/BrandsMarquee";
import { FounderBand } from "@/components/sections/home/FounderBand";
import { ContactSection } from "@/components/sections/home/ContactSection";

export const metadata: Metadata = pageMetadata("/", pageSeo.home);

export default function HomePage() {
  return (
    <>
      <JsonLd data={businessSchema()} />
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
