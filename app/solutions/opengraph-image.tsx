import { renderOg } from "@/lib/og";

export const alt = "IT infrastructure solutions from VIR Integrated Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Solutions", title: "Everything your IT runs on." });
}
