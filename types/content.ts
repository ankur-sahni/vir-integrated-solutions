import type { ImageKey } from "@/config/images";

export type SolutionSlug =
  | "data-centre-it-infrastructure"
  | "network-cyber-security"
  | "surveillance-access-communication"
  | "power-electrical-infrastructure"
  | "software-development";

export type ProductSlug =
  | "servers"
  | "computing"
  | "smart-touch-panels"
  | "routers"
  | "network-switches"
  | "wireless-access-points"
  | "firewalls"
  | "cctv-surveillance"
  | "biometric-access-control"
  | "ip-pbx"
  | "online-ups"
  | "smart-racks";

export type Faq = { q: string; a: string };

export type Seo = { title: string; description: string; keywords: string[] };

export type Solution = {
  slug: SolutionSlug;
  name: string;
  /** Short name for cards and tight layouts. */
  shortName: string;
  eyebrow: string;
  headline: string;
  summary: string;
  /** What the solution covers, as listed by the client. */
  scope: string[];
  relatedProducts: ProductSlug[];
  faqs: Faq[];
  heroImage: ImageKey;
  cardImage: ImageKey;
  seo: Seo;
};

export type Product = {
  slug: ProductSlug;
  name: string;
  featured: boolean;
  order: number;
  summary: string;
  types: { name: string; text: string }[];
  useCases: string[];
  brands: string[];
  relatedSolution: SolutionSlug;
  faqs: Faq[];
  heroImage: ImageKey;
  cardImage: ImageKey;
  seo: Seo;
};
