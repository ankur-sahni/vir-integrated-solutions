import type { Metadata } from "next";
import { requirementPresets } from "@/config/enquiry";
import { PageHero } from "@/components/page/PageHero";
import { MapEmbed } from "@/components/page/MapEmbed";
import { ContactSection } from "@/components/sections/home/ContactSection";

export const metadata: Metadata = {
  title: "Contact VIR Integrated Solutions, Mohali",
  description:
    "Call, WhatsApp or send an enquiry to VIR Integrated Solutions in Mullanpur, Mohali. We reply within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
        eyebrow="Contact"
        title="Let's plan your setup."
        text="Call, WhatsApp or send an enquiry. We reply within one business day."
      />
      <ContactSection pageName="your services" presets={requirementPresets} eyebrow="Enquiry" title="Send an enquiry." intro="Share a few details and we'll call you back." />
      <section aria-label="Map" className="bg-mist pb-24 lg:pb-32">
        <div className="container-x">
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
