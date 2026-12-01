import { renderOg } from "@/lib/og";

export const alt = "IT hardware supplied by VIR Integrated Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Products", title: "Hardware, supplied right." });
}
