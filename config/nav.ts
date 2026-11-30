import { products } from "@/data/products";
import { solutions } from "@/data/solutions";

export type NavItem = { href: string; label: string; summary?: string };
export type NavEntry = NavItem & { menu?: { items: NavItem[]; allHref: string; allLabel: string; columns: 1 | 2 | 3 } };

export const mainNav: NavEntry[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    href: "/solutions",
    label: "Solutions",
    menu: {
      items: solutions.map((s) => ({ href: `/solutions/${s.slug}`, label: s.name, summary: s.summary })),
      allHref: "/solutions",
      allLabel: "All solutions",
      columns: 2,
    },
  },
  {
    href: "/products",
    label: "Products",
    menu: {
      items: products.map((p) => ({ href: `/products/${p.slug}`, label: p.name, summary: p.summary })),
      allHref: "/products",
      allLabel: "All products",
      columns: 3,
    },
  },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

/** Page names used in the WhatsApp pre-fill: "I'm interested in {name}". Home and Contact use the generic message. */
export const pageNames: Record<string, string> = {
  "/about": "working with VIR",
  "/solutions": "your solutions",
  "/products": "your products",
  "/services": "Network AMC and support",
  ...Object.fromEntries(solutions.map((s) => [`/solutions/${s.slug}`, s.name])),
  ...Object.fromEntries(products.map((p) => [`/products/${p.slug}`, p.name])),
};
