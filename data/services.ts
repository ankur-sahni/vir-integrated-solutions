import type { Faq } from "@/types/content";

// TODO: verify service scope and FAQ answers with client before launch.
export const services = [
  {
    id: "network-amc",
    title: "Network AMC",
    text: "Annual maintenance that keeps your network healthy.",
    includes: [
      "Scheduled preventive maintenance visits",
      "Firmware and security updates",
      "Health checks for switches, firewalls and Wi-Fi",
      "Configuration backups and documentation",
      "Priority support when something fails",
    ],
  },
  {
    id: "installation",
    title: "Installation",
    text: "Our own teams rack, cable, configure and test.",
    includes: [
      "Site survey and installation plan",
      "Racking, structured cabling and labelling",
      "Device configuration and testing",
      "As-built documentation and handover",
    ],
  },
  {
    id: "support",
    title: "Support",
    text: "Help when something needs attention.",
    includes: [
      "Phone and WhatsApp support",
      "Remote troubleshooting",
      "On-site visits when needed",
      "Warranty claim coordination",
    ],
  },
];

export const supportSteps = [
  { title: "Raise", text: "Call, WhatsApp or email us with the issue." },
  { title: "Diagnose", text: "We troubleshoot remotely first, to save time." },
  { title: "Resolve", text: "If needed, an engineer visits your site." },
  { title: "Report", text: "You get a clear note of what was done." },
];

export const serviceFaqs: Faq[] = [
  { q: "What does network AMC cover?", a: "Preventive visits, firmware updates, health checks, configuration backups and support for your network equipment." },
  { q: "Do you support equipment you didn't supply?", a: "Yes. We audit and document what is in place first, then take it under AMC." },
  { q: "Can one AMC cover several sites?", a: "Yes. We plan visits and support across all your locations under one contract." },
  { q: "How do we raise a support request?", a: "Call, WhatsApp or email us. We log it and keep you updated until it is closed." },
];
