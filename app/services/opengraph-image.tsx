import { renderOg } from "@/lib/og";

export const alt = "Network AMC and IT support from VIR Integrated Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Services", title: "Installed and supported." });
}
