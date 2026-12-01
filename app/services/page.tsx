import type { Metadata } from "next";
import { pageSeo } from "@/config/seo";
import { pageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceFaqs, services, supportSteps } from "@/data/services";
import { PageHero } from "@/components/page/PageHero";
import { StepList } from "@/components/page/StepList";
import { FaqSection } from "@/components/page/FaqSection";
import { CtaBand } from "@/components/page/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PAGE_NAME = "Network AMC and support";

export const metadata: Metadata = pageMetadata("/services", pageSeo.services);

export default function ServicesPage() {
  return (
    <>
      {services.map((s) => (
        <JsonLd key={s.id} data={serviceSchema({ name: s.title, description: s.text, path: `/services#${s.id}` })} />
      ))}
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
        ]}
        eyebrow="Services"
        title="Installed and supported."
        text="AMC, installation and support from our own teams."
        pageName={PAGE_NAME}
        media="solution-network"
      />

      <section aria-labelledby="services-title" className="bg-white py-16 md:py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading id="services-title" eyebrow="What we do" title="Three ways we help." />
          <ul className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
            {services.map((s, i) => (
              <li
                key={s.id}
                id={s.id}
                className="flex scroll-mt-28 flex-col rounded-card bg-mist p-8 lg:p-10"
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="font-display text-small font-medium tracking-[0.08em] text-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-[clamp(1.5rem,1.3rem+0.8vw,2.25rem)] leading-tight font-semibold tracking-[-0.02em] text-navy">
                  {s.title}
                </h3>
                <p className="mt-3 text-navy/72">{s.text}</p>
                <ul className="mt-8 border-t border-navy/12">
                  {s.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 border-b border-navy/12 py-3.5 text-[0.9375rem] text-navy">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StepList id="support-title" eyebrow="Support process" title="How support works." steps={supportSteps} className="bg-mist" />
      <FaqSection faqs={serviceFaqs} />
      <CtaBand title="Get network AMC." pageName={PAGE_NAME} enquiryFor="network-amc" />
    </>
  );
}
