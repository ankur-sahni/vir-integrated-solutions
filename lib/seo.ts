import type { Metadata } from "next";
import { site } from "@/config/site";
import type { Seo } from "@/types/content";

export const TITLE_SUFFIX = " | VIR";

/** Canonical, Open Graph and Twitter tags for one page; the OG image comes from the route's opengraph-image file. */
export function pageMetadata(path: string, seo: Seo): Metadata {
  const fullTitle = `${seo.title}${TITLE_SUFFIX}`;
  return {
    // Absolute so the home page, which the layout template skips, gets the same suffix.
    title: { absolute: fullTitle },
    description: seo.description,
    keywords: seo.keywords.length ? seo.keywords : undefined,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description: seo.description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: seo.description },
  };
}
