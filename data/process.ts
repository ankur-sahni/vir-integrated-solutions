export type RackLayer = "patch" | "switch" | "server" | "firewall" | "ups";

export type ProcessStep = { title: string; text: string; layer: RackLayer };

// Process and 4S lines are the client's own wording (3 Dec 2026).
export const processSteps: ProcessStep[] = [
  { title: "Assess", text: "Understand requirements, evaluate infrastructure and identify project needs.", layer: "patch" },
  { title: "Design", text: "Develop customized, scalable and future ready design.", layer: "switch" },
  { title: "Supply", text: "Deliver quality-assured hardware, equipment and technology components.", layer: "server" },
  { title: "Install", text: "Execute professional installation, configuration, integration and commissioning with labelling.", layer: "firewall" },
  { title: "Support", text: "Ensure continuous support through monitoring, maintenance, optimize, AMC & technical support.", layer: "ups" },
];

export const fourS = [
  { title: "Sales", text: "Right hardware & solution pitched, sourced and supplied." },
  { title: "Solution", text: "Design integrated solutions through technology & expertise." },
  { title: "Services", text: "Smart technology, seamless services with our dedicated teams." },
  { title: "Support", text: "Reliable support on time, minimizing downtime, maximizing performance." },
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
