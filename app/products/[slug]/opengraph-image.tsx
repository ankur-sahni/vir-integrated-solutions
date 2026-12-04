import { renderOg } from "@/lib/og";
import { productBySlug, products } from "@/data/products";

export const alt = "IT hardware from VIR Integrated Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = productBySlug((await params).slug);
  // Name only: the client's summaries are too long for the share card.
  return renderOg({ eyebrow: "Products", title: product ? `${product.name}.` : "Hardware, supplied right." });
}
