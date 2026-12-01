import type { Seo } from "@/types/content";

/** One primary search target per static page. Solution and product pages carry their own in the data files. */
export const pageSeo = {
  home: {
    title: "IT Infrastructure Company in Chandigarh & Mohali",
    description:
      "Data centres, networking, security, surveillance and power for corporates and enterprises across North India. Sales, solution, services and support.",
    keywords: ["IT infrastructure company Chandigarh", "IT infrastructure company Mohali", "data centre solutions North India"],
  },
  about: {
    title: "About VIR Integrated Solutions, Mohali",
    description:
      "VIR Integrated Solutions designs, supplies, installs and supports IT infrastructure for corporates and enterprises across North India, from Mohali.",
    keywords: ["IT company Mohali", "IT infrastructure partner Punjab"],
  },
  solutions: {
    title: "IT Infrastructure Solutions in Chandigarh",
    description:
      "Data centres, networking, security, surveillance, power and software for corporates and enterprises across North India, planned and installed end to end.",
    keywords: ["IT solutions Chandigarh", "IT infrastructure solutions Mohali"],
  },
  products: {
    title: "IT Hardware Supplier in Chandigarh & Punjab",
    description:
      "Servers, computing, networking, firewalls, CCTV, biometrics, IP PBX, online UPS and smart racks, supplied and installed in Chandigarh, Mohali and Punjab.",
    keywords: ["IT hardware supplier Chandigarh", "networking products Punjab"],
  },
  services: {
    title: "Network AMC & IT Support in Chandigarh & Mohali",
    description:
      "Network AMC, installation and IT support for businesses in Chandigarh, Mohali and North India, delivered by our own dedicated teams.",
    keywords: ["network AMC Chandigarh", "IT AMC services Mohali"],
  },
  contact: {
    title: "Contact Us: IT Infrastructure in Mohali",
    description: "Call, WhatsApp or send an enquiry to VIR Integrated Solutions in Mullanpur, Mohali. We reply within one business day.",
    keywords: ["contact IT company Mohali"],
  },
  privacy: {
    title: "Privacy Policy",
    description: "How VIR Integrated Solutions collects, uses and protects the details you share through this website.",
    keywords: [],
  },
} satisfies Record<string, Seo>;
