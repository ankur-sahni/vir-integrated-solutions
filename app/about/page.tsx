import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/config/site";
import { image } from "@/config/images";
import { companyIntro, founderMessage, values } from "@/data/process";
import { PageHero } from "@/components/page/PageHero";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { CtaBand } from "@/components/page/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealText } from "@/components/ui/RevealText";
import { FourS } from "@/components/sections/home/FourS";
import { CoverageMap } from "@/components/about/CoverageMap";

const PAGE_NAME = "working with VIR";

export const metadata: Metadata = {
  title: "About VIR Integrated Solutions",
  description:
    "VIR Integrated Solutions designs, supplies, installs and supports IT infrastructure for corporates and enterprises across North India, from Mohali.",
};

export default function AboutPage() {
  const photo = image("founder");
  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
        eyebrow="About VIR"
        title={site.tagline}
        text="IT infrastructure for corporates and enterprises across North India."
        pageName={PAGE_NAME}
        media="solution-data-centre"
      />

      <FeatureGrid items={companyIntro} heading={<SectionHeading id="intro-title" eyebrow="Who we are" title="One partner for IT." />} />

      <section aria-labelledby="founder-title" className="relative isolate overflow-clip bg-navy py-24 text-white lg:py-32">
        <div
          className="absolute top-1/2 left-[12%] -z-10 size-[720px] -translate-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--blue)_26%,transparent),transparent_65%)]"
          aria-hidden
        />
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
          <figure className="lg:col-span-4" data-reveal>
            {photo.src && (
              <Image
                src={photo.src}
                alt={photo.alt}
                width={420}
                height={420}
                sizes="(min-width: 1024px) 30vw, 70vw"
                className="aspect-square w-full max-w-[300px] rounded-panel object-cover ring-1 ring-blue-on-dark/50 ring-offset-8 ring-offset-navy lg:max-w-[380px]"
              />
            )}
            <figcaption className="mt-8">
              <span className="block font-medium text-white">{site.founder.name}</span>
              <span className="text-small text-white/65">Founder · {site.founder.experience} in IT</span>
            </figcaption>
          </figure>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="eyebrow text-blue-on-dark" data-reveal>
              From the founder
            </p>
            <RevealText id="founder-title" text="We deliver trust." className="mt-4 text-h2 text-white" />
            <div data-long className="mt-8 flex max-w-[62ch] flex-col gap-5 text-white/80 lg:text-[1.0625rem]" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              {founderMessage.full.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FourS />

      <section aria-labelledby="coverage-title" className="bg-mist py-24 lg:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="eyebrow text-blue" data-reveal>
              Coverage
            </p>
            <RevealText id="coverage-title" text="Across North India." className="mt-4 text-h2 text-navy" />
            <p className="mt-5 max-w-[40ch] text-navy/72" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              Head office in Mohali, serving businesses across the region.
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-x-6" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
              {site.regionsServed.map((r) => (
                <li key={r} className="border-b border-navy/12 py-3 text-navy">
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-panel bg-navy p-4 sm:p-8 lg:col-span-7">
            <CoverageMap className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="bg-white py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading id="values-title" eyebrow="Values" title="What we stand for." />
          <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="border-t border-navy/12 pt-8" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="font-display text-[3.5rem] leading-none font-semibold tracking-[-0.04em] text-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-h3 text-navy">{v.title}</h3>
                <p className="mt-2 max-w-[30ch] text-navy/70">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand pageName={PAGE_NAME} />
    </>
  );
}
