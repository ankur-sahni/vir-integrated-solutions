export type RackLayer = "patch" | "switch" | "server" | "firewall" | "ups";

export type ProcessStep = { title: string; text: string; layer: RackLayer };

export const processSteps: ProcessStep[] = [
  { title: "Assess", text: "We audit load, space, power and cooling on site.", layer: "patch" },
  { title: "Design", text: "Rack layouts, cabling paths and network plans, drawn to scale.", layer: "switch" },
  { title: "Supply", text: "The right hardware, delivered on time.", layer: "server" },
  { title: "Install", text: "Dedicated teams rack, cable, test and label everything.", layer: "firewall" },
  { title: "Support", text: "Network AMC and on-call support keep it running.", layer: "ups" },
];

export const fourS = [
  { title: "Sales", text: "The right hardware, sourced and supplied." },
  { title: "Solution", text: "Designs that fit your site and budget." },
  { title: "Services", text: "Installation by our own dedicated teams." },
  { title: "Support", text: "Network AMC and help when you need it." },
];

export const whyVir = [
  { title: "13+ years' experience", text: "Our founder has spent over 13 years in the IT industry." },
  { title: "Dedicated installation teams", text: "Our own teams install, test and document every job." },
  { title: "Network AMC", text: "Preventive maintenance and support after handover." },
  { title: "North India coverage", text: "Serving corporates and enterprises across the region." },
];

// Client-supplied founder's message (29 Nov 2026), punctuation lightly edited.
export const founderMessage = {
  excerpt: "We don't just deliver technology. We deliver trust.",
  full: [
    "With over 13 years of experience in the IT industry, I founded VIR Integrated Solutions with a vision to deliver reliable, innovative and future-ready technology solutions.",
    "Our focus is on IT Sales, Infrastructure, Networking, Security, Technical Support and Professional Services.",
    "We believe in building long-term relationships through quality, integrity and customer satisfaction. At VIR, we don't just deliver technology; we deliver trust and solutions that help businesses grow.",
  ],
};
