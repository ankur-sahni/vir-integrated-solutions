import Link from "next/link";
import { featuredProducts } from "@/data/products";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";

export function ProductsSection() {
  return (
    <section aria-labelledby="products-title" className="bg-white py-16 md:py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          id="products-title"
          eyebrow="Products"
          title="Hardware, supplied right."
          action={
            <Link href="/products" className="group inline-flex min-h-11 items-center gap-2 font-medium text-blue">
              View all products
              <ArrowRightIcon size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />
      </div>

      {/* Phones get an intentional snap row; larger screens get the grid. */}
      <div className="container-x mt-14 lg:mt-16">
        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:gap-6 xl:grid-cols-4">
          {featuredProducts.map((p, i) => (
            <li key={p.slug} className="w-[86%] shrink-0 snap-start md:w-auto">
              <Card
                href={`/products/${p.slug}`}
                title={p.name}
                text={p.summary}
                media={p.cardImage}
                morph={p.slug}
                index={i % 4}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 86vw"
                className="h-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
