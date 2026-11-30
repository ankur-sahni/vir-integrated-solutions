export type SolutionSlug =
  | "data-centre-it-infrastructure"
  | "network-cyber-security"
  | "surveillance-access-communication"
  | "power-electrical-infrastructure"
  | "software-development";

export type SolutionNav = {
  slug: SolutionSlug;
  name: string;
  summary: string;
};

export const solutions: SolutionNav[] = [
  {
    slug: "data-centre-it-infrastructure",
    name: "Data Centre & IT Infrastructure",
    summary: "Racks, servers, storage and cabling, planned and built end to end.",
  },
  {
    slug: "network-cyber-security",
    name: "Network & Cyber Security",
    summary: "Switching, Wi-Fi and firewalls designed for uptime and control.",
  },
  {
    slug: "surveillance-access-communication",
    name: "Surveillance, Access & Communication",
    summary: "CCTV, biometric access and IP PBX for safer, connected sites.",
  },
  {
    slug: "power-electrical-infrastructure",
    name: "Power & Electrical Infrastructure",
    summary: "Online UPS, smart racks and clean power for critical loads.",
  },
  {
    slug: "software-development",
    name: "Software Development",
    summary: "Websites and business apps, built for web and mobile.",
  },
];
