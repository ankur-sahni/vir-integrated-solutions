import { site } from "@/config/site";
import type { Faq } from "@/types/content";

const url = (path: string) => new URL(path, site.domain).toString();
const ORG_ID = url("/#organization");
const BUSINESS_ID = url("/#business");

const address = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

const areaServed = site.regionsServed.map((name) => ({ "@type": "AdministrativeArea", name }));

const founder = { "@type": "Person", name: site.founder.name, jobTitle: "Founder" };

/** Organization plus the local business listing; name, address and phones must match the Google Business Profile. */
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        url: site.domain,
        logo: url("/icon.png"),
        email: site.email,
        telephone: site.phones[0],
        address,
        founder,
        sameAs: Object.values(site.social),
      },
      {
        "@type": "ProfessionalService",
        "@id": BUSINESS_ID,
        name: site.name,
        slogan: site.tagline,
        description: site.description,
        url: site.domain,
        image: url("/opengraph-image"),
        logo: url("/icon.png"),
        email: site.email,
        telephone: site.phones,
        address,
        ...(site.geo && { geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } }),
        areaServed,
        founder,
        parentOrganization: { "@id": ORG_ID },
      },
    ],
  };
}

export function serviceSchema({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: url(path),
    provider: { "@type": "ProfessionalService", "@id": BUSINESS_ID, name: site.name },
    areaServed,
  };
}

export function itemListSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: url(item.path) })),
  };
}

export function breadcrumbSchema(crumbs: { href: string; label: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: url(c.href) })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
