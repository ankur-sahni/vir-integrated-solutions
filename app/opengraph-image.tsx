import { renderOg } from "@/lib/og";

export const alt = "VIR Integrated Solutions: data centres and IT infrastructure across North India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "IT Infrastructure · North India", title: "Data centres, built right." });
}
