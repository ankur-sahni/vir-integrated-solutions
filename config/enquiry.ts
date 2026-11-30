import { products } from "@/data/products";
import { solutions } from "@/data/solutions";

export const requirementOptions = [...solutions.map((s) => s.name), "Products / hardware supply", "Network AMC", "Other"];

/** `/contact?for={key}` pre-selects the Requirement for the page the visitor came from. */
export const requirementPresets: Record<string, string> = {
  ...Object.fromEntries(solutions.map((s) => [s.slug, s.name])),
  ...Object.fromEntries(products.map((p) => [p.slug, "Products / hardware supply"])),
  products: "Products / hardware supply",
  "network-amc": "Network AMC",
};
