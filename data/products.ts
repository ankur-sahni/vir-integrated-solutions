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

export type ProductNav = {
  slug: ProductSlug;
  name: string;
  summary: string;
  featured: boolean;
};

export const products: ProductNav[] = [
  { slug: "servers", name: "Servers", summary: "Rack and tower servers for every workload.", featured: true },
  { slug: "computing", name: "Computing", summary: "Desktops, workstations and laptops.", featured: true },
  { slug: "smart-touch-panels", name: "Smart Touch Panels", summary: "Interactive displays for rooms and classrooms.", featured: false },
  { slug: "routers", name: "Routers", summary: "Branch and enterprise routing.", featured: false },
  { slug: "network-switches", name: "Network Switches", summary: "Access, core and PoE switching.", featured: true },
  { slug: "wireless-access-points", name: "Wireless Access Points", summary: "Managed Wi-Fi for offices and campuses.", featured: true },
  { slug: "firewalls", name: "Firewalls", summary: "Next-generation perimeter security.", featured: true },
  { slug: "cctv-surveillance", name: "CCTV Surveillance", summary: "IP cameras, NVRs and monitoring.", featured: true },
  { slug: "biometric-access-control", name: "Biometric & Access Control", summary: "Attendance and door access systems.", featured: false },
  { slug: "ip-pbx", name: "IP PBX", summary: "Business telephony over IP.", featured: false },
  { slug: "online-ups", name: "Online UPS", summary: "Double-conversion power protection.", featured: true },
  { slug: "smart-racks", name: "Smart Racks", summary: "Racks with built-in cooling, power and monitoring.", featured: true },
];
