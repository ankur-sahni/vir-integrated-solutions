import type { Metadata } from "next";
import { products } from "@/data/products";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";
import { Card } from "@/components/ui/Card";
import { BrandsMarquee } from "@/components/sections/home/BrandsMarquee";

export const metadata: Metadata = {
  title: "IT Hardware Supplier in Chandigarh & Punjab",
  description:
    "Servers, computing, networking, firewalls, CCTV, biometrics, IP PBX, online UPS and smart racks, supplied and installed across Chandigarh, Mohali and Punjab.",
};

export default function ProductsPage() {
  const sorted = [...products].sort((a, b) => a.order - b.order);
  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/products", label: "Products" },
        ]}
        eyebrow="Products"
        title="Hardware, supplied right."
        text="Twelve categories, from servers to smart racks, supplied and installed."
        pageName="your products"
        media="product-smart-racks"
      />
      <section aria-labelledby="all-products" className="bg-mist py-24 lg:py-32">
        <h2 id="all-products" className="sr-only">
          All product categories
        </h2>
        <div className="container-x">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 2xl:grid-cols-4">
            {sorted.map((p, i) => (
              <li key={p.slug}>
                <Card
                  href={`/products/${p.slug}`}
                  title={p.name}
                  text={p.summary}
                  media={p.cardImage}
                  morph={p.slug}
                  index={i % 4}
                  sizes="(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-full"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <BrandsMarquee />
      <CtaBand pageName="your products" enquiryFor="products" />
    </>
  );
}
