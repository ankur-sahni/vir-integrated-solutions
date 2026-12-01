import { renderOg } from "@/lib/og";

export const alt = "VIR Integrated Solutions privacy policy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Legal", title: "Privacy policy." });
}
