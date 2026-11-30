import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productBySlug, products } from "@/data/products";
import { solutionBySlug } from "@/data/solutions";
import { PageHero } from "@/components/page/PageHero";
import { FaqSection } from "@/components/page/FaqSection";
import { CtaBand } from "@/components/page/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealText } from "@/components/ui/RevealText";
import { Media, MediaMorph } from "@/components/ui/Media";
import { ArrowRightIcon } from "@/components/ui/icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = productBySlug((await params).slug);
  if (!product) return {};
  return { title: product.seo.title, description: product.seo.description, keywords: product.seo.keywords };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = productBySlug((await params).slug);
  if (!product) notFound();
  const solution = solutionBySlug(product.relatedSolution);

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/products", label: "Products" },
          { href: `/products/${product.slug}`, label: product.name },
        ]}
        eyebrow={solution?.shortName ?? "Products"}
        title={product.name}
        text={product.summary}
        pageName={product.name}
        media={product.heroImage}
        morph={product.slug}
      />

      <section aria-labelledby="types-title" className="bg-white py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading id="types-title" eyebrow="Range" title="Types we supply." />
          <ul className={`mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6 ${product.types.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {product.types.map((t, i) => (
              <li key={t.name} className="rounded-card bg-white shadow-sm outline outline-1 -outline-offset-1 outline-[var(--hairline)]" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <div className="card-media media-field">
                  <div className="absolute inset-0">
                    <Media media={t.image} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
                  </div>
                </div>
                <div className="px-6 pt-5 pb-6">
                  <h3 className="text-h3 text-navy">{t.name}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-normal text-navy/70">{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="uses-title" className="bg-mist py-24 lg:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className={product.brands.length ? "lg:col-span-6" : "lg:col-span-8"}>
            <p className="eyebrow text-blue" data-reveal>
              Use cases
            </p>
            <RevealText id="uses-title" text="Where they fit." className="mt-4 text-h2 text-navy" />
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {product.useCases.map((u, i) => (
                <li key={u} className="flex items-center gap-4 border-b border-navy/12 py-4 text-navy" data-reveal style={{ "--i": i } as React.CSSProperties}>
                  <span className="size-1.5 shrink-0 rounded-full bg-blue" aria-hidden />
                  {u}
                </li>
              ))}
            </ul>
          </div>
          {product.brands.length > 0 && (
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="eyebrow font-sans text-blue" data-reveal>
                Brands we supply
              </h2>
              <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-3" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
                {product.brands.map((b) => (
                  <li key={b} className="font-display text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] font-semibold tracking-[-0.02em] text-navy/45">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {solution && (
        <section aria-labelledby="solution-title" className="bg-white pt-24 lg:pt-32">
          <div className="container-x">
            <h2 id="solution-title" className="eyebrow font-sans text-blue" data-reveal>
              Part of a complete build
            </h2>
            <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="mt-8">
              <Link href={`/solutions/${solution.slug}`} className="card group md:flex-row md:items-center">
                <MediaMorph id={solution.slug}>
                  <div className="card-media media-field md:mb-2 md:w-[44%] md:shrink-0">
                    <div className="card-media-inner">
                      <Media media={solution.cardImage} sizes="(min-width: 768px) 40vw, 100vw" />
                    </div>
                  </div>
                </MediaMorph>
                <div className="relative flex-1 px-6 pt-6 pr-14 pb-8 md:px-12 lg:px-16">
                  <p className="text-small text-navy/60">Solution</p>
                  <h3 className="mt-2 font-display text-[clamp(1.375rem,1.15rem+0.9vw,2rem)] leading-tight font-semibold tracking-[-0.02em] text-navy">{solution.name}</h3>
                  <p className="mt-3 max-w-[40ch] text-navy/70">{solution.summary}</p>
                  <ArrowRightIcon size={24} className="card-arrow absolute right-6 bottom-8 text-blue md:right-10" />
                </div>
                <span className="card-cursor rounded-control bg-white px-3 py-1.5 text-small font-medium text-navy shadow-md" aria-hidden>
                  View
                </span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <FaqSection faqs={product.faqs} />
      <CtaBand pageName={product.name} enquiryFor={product.slug} />
    </>
  );
}
