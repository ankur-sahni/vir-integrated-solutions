import type { Metadata } from "next";
import { pageSeo } from "@/config/seo";
import { pageMetadata } from "@/lib/seo";
import { businessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { requirementPresets } from "@/config/enquiry";
import { PageHero } from "@/components/page/PageHero";
import { MapEmbed } from "@/components/page/MapEmbed";
import { CoverageMap } from "@/components/about/CoverageMap";
import { ContactSection } from "@/components/sections/home/ContactSection";

export const metadata: Metadata = pageMetadata("/contact", pageSeo.contact);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={businessSchema()} />
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
        eyebrow="Contact"
        title="Let's plan your setup."
        text="Call, WhatsApp or send an enquiry. We reply within one business day."
        aside={<CoverageMap className="coverage-map-hero h-auto w-full" reveal={false} />}
      />
      <ContactSection pageName="your services" presets={requirementPresets} eyebrow="Enquiry" title="Send an enquiry." intro="Share a few details and we'll call you back." />
      <section aria-label="Map" className="bg-mist pb-16 md:pb-24 lg:pb-32">
        <div className="container-x">
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
