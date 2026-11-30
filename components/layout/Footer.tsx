import Image from "next/image";
import Link from "next/link";
import badge from "@/public/brand/client/vir-badge.png";
import { fullAddress, site, telHref } from "@/config/site";
import { WhatsAppLink } from "./PageName";
import { solutions } from "@/data/solutions";
import { products } from "@/data/products";
import { TrackedLink } from "@/components/ui/TrackedLink";

const company = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

const socialLabels = { linkedin: "LinkedIn", instagram: "Instagram", facebook: "Facebook", youtube: "YouTube" } as const;

export function Footer() {
  const social = Object.entries(site.social) as [keyof typeof socialLabels, string][];
  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Image src={badge} alt={site.name} width={112} height={112} sizes="112px" className="rounded-full" />
          <p className="mt-6 max-w-[34ch] text-white/72">
            Data centres and IT infrastructure for corporates and enterprises across North India.
          </p>
          {social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {social.map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="text-small text-white/72 hover:text-white">
                    {socialLabels[key]}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <FooterColumn title="Solutions" className="lg:col-span-3">
          {solutions.map((s) => (
            <FooterLink key={s.slug} href={`/solutions/${s.slug}`}>
              {s.name}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Products" className="lg:col-span-3">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-1">
            {products.filter((p) => p.featured).map((p) => (
              <FooterLink key={p.slug} href={`/products/${p.slug}`}>
                {p.name}
              </FooterLink>
            ))}
            <FooterLink href="/products">All products</FooterLink>
          </div>
        </FooterColumn>

        <FooterColumn title="Company" className="lg:col-span-2">
          {company.map((c) => (
            <FooterLink key={c.href} href={c.href}>
              {c.label}
            </FooterLink>
          ))}
        </FooterColumn>
      </div>

      <div className="container-x">
        <address className="grid gap-6 border-t border-[var(--hairline-on-dark)] py-10 not-italic text-small text-white/72 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-1">
            <span className="eyebrow text-blue-on-dark">Call</span>
            {site.phones.map((p) => (
              <TrackedLink key={p} href={telHref(p)} event="call_click" location="footer" className="w-fit text-white hover:text-blue-on-dark">
                {p}
              </TrackedLink>
            ))}
          </div>
          <div className="flex flex-col gap-1">
            <span className="eyebrow text-blue-on-dark">Write</span>
            <TrackedLink href={`mailto:${site.email}`} event="email_click" location="footer" className="w-fit text-white hover:text-blue-on-dark">
              {site.email}
            </TrackedLink>
            <WhatsAppLink location="footer" className="w-fit text-white hover:text-blue-on-dark">
              WhatsApp
            </WhatsAppLink>
          </div>
          <div className="flex flex-col gap-1 lg:col-span-2">
            <span className="eyebrow text-blue-on-dark">Visit</span>
            <span className="max-w-[44ch]">{fullAddress}</span>
            <span>GSTIN {site.gstin}</span>
          </div>
        </address>

        <div className="flex flex-col gap-3 border-t border-[var(--hairline-on-dark)] py-8 text-small text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.tagline}
          </p>
          <Link href="/privacy-policy" className="w-fit hover:text-white">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="eyebrow font-sans text-blue-on-dark">{title}</h2>
      <div className="mt-5 flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="w-fit text-[0.9375rem] text-white/80 transition-colors duration-200 hover:text-white">
      {children}
    </Link>
  );
}
