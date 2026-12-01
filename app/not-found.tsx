import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import "@/components/sections/hero/hero.css";

export const metadata: Metadata = { title: "Page not found" };

const links = [
  { href: "/solutions", label: "Solutions", text: "Data centres, networks, security and power." },
  { href: "/products", label: "Products", text: "Servers to smart racks, supplied and installed." },
  { href: "/contact", label: "Contact", text: "Call, WhatsApp or send an enquiry." },
];

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="relative isolate -mt-[var(--header-h)] overflow-clip bg-navy text-white">
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden />
      <div className="container-x flex min-h-[min(calc(100svh-var(--strip-h)),900px)] flex-col justify-center pt-[calc(var(--header-h)+48px)] pb-20">
        <p className="eyebrow text-blue-on-dark hero-fade-up">Error 404</p>
        <h1 id="nf-title" className="mt-4 text-title font-semibold text-white">
          <span className="hero-line">
            <span className="hero-line-inner">Page not found.</span>
          </span>
        </h1>
        <p className="mt-6 max-w-[44ch] text-white/75 hero-fade-up" style={{ "--d": 1 } as React.CSSProperties}>
          The page may have moved. Try one of these instead.
        </p>
        <ul className="mt-12 grid gap-4 hero-fade-up md:grid-cols-3 lg:gap-6" style={{ "--d": 2 } as React.CSSProperties}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group flex h-full flex-col rounded-card bg-white/[0.06] p-6 ring-1 ring-white/12 transition-colors duration-300 hover:bg-white/[0.1] lg:p-8"
              >
                <span className="flex items-center justify-between font-display text-h3 font-semibold">
                  {l.label}
                  <ArrowRightIcon size={20} className="text-blue-on-dark transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="mt-2 text-white/70">{l.text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="mt-10 inline-flex min-h-11 w-fit items-center gap-2 font-medium text-white/85 hover:text-white">
          Back to home
        </Link>
      </div>
    </section>
  );
}
