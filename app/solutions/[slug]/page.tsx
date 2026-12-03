import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import { solutionBySlug, solutions } from "@/data/solutions";
import { productBySlug } from "@/data/products";
import { processSteps } from "@/data/process";
import { PageHero } from "@/components/page/PageHero";
import { StepList } from "@/components/page/StepList";
import { FaqSection } from "@/components/page/FaqSection";
import { CtaBand } from "@/components/page/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export const dynamicParams = false;

// Grid per card count, so no row is left half empty; five cards go 3 + 2 like the home page.
const RELATED_COLS: Record<number, string> = { 2: "", 4: "xl:grid-cols-4", 5: "lg:grid-cols-6" };
const FIVE_SPANS = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2 lg:col-start-2", "sm:col-span-2 lg:col-span-2"];

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const solution = solutionBySlug((await params).slug);
  if (!solution) return {};
  return pageMetadata(`/solutions/${solution.slug}`, solution.seo);
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const solution = solutionBySlug((await params).slug);
  if (!solution) notFound();
  const related = solution.relatedProducts.map(productBySlug).filter((p) => p !== undefined);
  const cols = RELATED_COLS[related.length] ?? "lg:grid-cols-3";

  return (
    <>
      <JsonLd data={serviceSchema({ name: solution.name, description: solution.seo.description, path: `/solutions/${solution.slug}` })} />
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/solutions", label: "Solutions" },
          { href: `/solutions/${solution.slug}`, label: solution.shortName },
        ]}
        eyebrow={solution.eyebrow}
        title={solution.headline}
        text={solution.summary}
        pageName={solution.name}
        media={solution.heroImage}
        morph={solution.slug}
      />

      <section aria-labelledby="deliver-title" className="bg-white py-16 md:py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading id="deliver-title" eyebrow={solution.name} title="What we deliver." />
          <ul className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {solution.scope.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-4 border-b border-navy/12 py-5 text-[1.0625rem] text-navy"
                data-reveal
                style={{ "--i": i % 3 } as React.CSSProperties}
              >
                <span className="size-1.5 shrink-0 rounded-full bg-blue" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-mist py-16 md:py-24 lg:py-32">
          <div className="container-x">
            <SectionHeading id="related-title" eyebrow="Products" title="Hardware we supply for this." />
            <ul className={`mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6 ${cols}`}>
              {related.map((p, i) => (
                <li key={p.slug} className={related.length === 5 ? FIVE_SPANS[i] : ""}>
                  <Card
                    href={`/products/${p.slug}`}
                    title={p.name}
                    text={p.summary}
                    media={p.cardImage}
                    morph={p.slug}
                    index={i % 4}
                    wideFrom={related.length === 5 && i === 4 ? "md" : related.length === 2 ? "lg" : undefined}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <StepList id="process-title" eyebrow="How we deliver" title="One process, every project." steps={processSteps} />
      <FaqSection faqs={solution.faqs} className="bg-mist" />
      <CtaBand pageName={solution.name} enquiryFor={solution.slug} />
    </>
  );
}
