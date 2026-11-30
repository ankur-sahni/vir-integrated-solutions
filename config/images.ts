import type { StaticImageData } from "next/image";
import founder from "@/public/images/founder-chander-shekher.jpg";

/** Drawn placeholder used until the client's 3D renders arrive. */
export type ArtKind =
  | "rack"
  | "smart-rack"
  | "network"
  | "camera"
  | "ups"
  | "code"
  | "server"
  | "laptop"
  | "touch-panel"
  | "router"
  | "switch"
  | "access-point"
  | "firewall"
  | "biometric"
  | "phone";

type ImageSlot = { alt: string; art?: ArtKind; src?: StaticImageData };

// TODO: replace `art` placeholders with final renders by adding `src` (import the file above).
export const images = {
  "solution-data-centre": { alt: "Server rack populated with switches, servers and UPS", art: "rack" },
  "solution-network": { alt: "Stacked network switch and firewall", art: "network" },
  "solution-surveillance": { alt: "Dome security camera", art: "camera" },
  "solution-power": { alt: "Online UPS tower", art: "ups" },
  "solution-software": { alt: "Browser window and phone showing application code", art: "code" },
  "product-servers": { alt: "Rack-mount server", art: "server" },
  "product-computing": { alt: "Business laptop", art: "laptop" },
  "product-smart-touch-panels": { alt: "Interactive touch panel display", art: "touch-panel" },
  "product-routers": { alt: "Enterprise router", art: "router" },
  "product-network-switches": { alt: "Managed network switch", art: "switch" },
  "product-wireless-access-points": { alt: "Ceiling-mount wireless access point", art: "access-point" },
  "product-firewalls": { alt: "Next-generation firewall appliance", art: "firewall" },
  "product-cctv-surveillance": { alt: "IP surveillance camera", art: "camera" },
  "product-biometric-access-control": { alt: "Biometric access control terminal", art: "biometric" },
  "product-ip-pbx": { alt: "IP desk phone", art: "phone" },
  "product-online-ups": { alt: "Online UPS tower", art: "ups" },
  "product-smart-racks": { alt: "Smart rack with glass door and monitoring display", art: "smart-rack" },
  founder: { alt: "Chander Shekher, founder of VIR Integrated Solutions", src: founder },
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;

export function image(key: ImageKey): ImageSlot {
  return images[key];
}
