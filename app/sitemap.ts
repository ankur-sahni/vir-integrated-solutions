import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { solutions } from "@/data/solutions";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: new URL(path, site.domain).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority,
  });
  return [
    entry("/", 1),
    entry("/solutions", 0.9),
    ...solutions.map((s) => entry(`/solutions/${s.slug}`, 0.9)),
    entry("/products", 0.8),
    ...products.map((p) => entry(`/products/${p.slug}`, 0.8)),
    entry("/services", 0.8),
    entry("/about", 0.6),
    entry("/contact", 0.7),
    entry("/privacy-policy", 0.2),
  ];
}
