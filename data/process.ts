export type RackLayer = "patch" | "switch" | "server" | "firewall" | "ups";

export type ProcessStep = { title: string; text: string; layer: RackLayer };

export const processSteps: ProcessStep[] = [
  { title: "Assess", text: "We audit load, space, power and cooling on site.", layer: "patch" },
  { title: "Design", text: "Rack layouts, cabling and network plans, to scale.", layer: "switch" },
  { title: "Supply", text: "The right hardware, delivered on time.", layer: "server" },
  { title: "Install", text: "Our own teams rack, cable, test and label it all.", layer: "firewall" },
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

export const companyIntro = [
  { title: "What we do", text: "We design, supply, install and support IT infrastructure, end to end." },
  { title: "Who we serve", text: "Corporates and enterprises across North India." },
  { title: "How we work", text: "Our own dedicated teams handle every installation." },
];

// Drawn from the founder's message: quality, integrity, customer satisfaction and long-term relationships.
export const values = [
  { title: "Integrity", text: "Clear advice and honest recommendations." },
  { title: "Quality", text: "Work done properly, tested and documented." },
  { title: "Customer satisfaction", text: "We judge success by how your systems run." },
  { title: "Long-term relationships", text: "We stay with you long after handover." },
];
