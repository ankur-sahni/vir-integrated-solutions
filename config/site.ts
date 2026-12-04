export const site = {
  name: "VIR Integrated Solutions",
  shortName: "VIR",
  tagline: "Technology. Perfected.",
  description:
    "IT infrastructure, data centres, networking, security and power for corporates and enterprises across North India.",
  domain: "https://virintsol.com",
  phones: ["+91 98723 51619", "+91 94630 31619", "+91 98162 33939"],
  // TODO: confirm with client which number has WhatsApp.
  whatsapp: "919872351619",
  email: "cs@virintsol.com",
  address: {
    street: "Kamao Colony, Nada Road, Nayagaon, Karoran",
    locality: "Mullanpur, SAS Nagar",
    region: "Punjab",
    postalCode: "160103",
    country: "IN",
  },
  gstin: "03DUJPS1246E1ZS",
  areaServed: "North India",
  // TODO: client to share the office map pin; coordinates feed the LocalBusiness schema.
  geo: null as { lat: number; lng: number } | null,
  regionsServed: ["Punjab", "Chandigarh", "Haryana", "Himachal Pradesh", "Jammu & Kashmir", "Delhi", "Uttarakhand", "Uttar Pradesh", "Rajasthan"],
  founder: { name: "Chander Shekher", experience: "13+ years" },
  // TODO: client creates social pages in late December 2026.
  social: {} as Partial<Record<"linkedin" | "instagram" | "facebook" | "youtube", string>>,
  invocation: "शिव सदा सहायते",
} as const;

export const fullAddress = [site.address.street, site.address.locality, `${site.address.region} ${site.address.postalCode}`].join(", ");

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export function whatsappHref(pageName?: string) {
  const text = pageName
    ? `Hi ${site.name}, I'm interested in ${pageName}.`
    : `Hi ${site.name}, I'd like to discuss a requirement.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
