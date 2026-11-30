import { fullAddress, site, telHref, whatsappHref } from "@/config/site";
import { requirementOptions } from "@/config/enquiry";
import { RevealText } from "@/components/ui/RevealText";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { ContactForm } from "@/components/forms/ContactForm";

type Props = {
  pageName?: string;
  defaultRequirement?: string;
  presets?: Record<string, string>;
  eyebrow?: string;
  title?: string;
  intro?: string;
};

export function ContactSection({
  pageName = "your services",
  defaultRequirement,
  presets,
  eyebrow = "Contact",
  title = "Let's plan your setup.",
  intro = "Tell us what you need. We reply within one business day.",
}: Props) {
  const row = "flex items-start gap-4 py-5 border-t border-[var(--hairline)]";
  const icon = "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-control bg-white text-blue shadow-sm";
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-mist py-24 lg:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="eyebrow text-blue" data-reveal>
            {eyebrow}
          </p>
          <RevealText id="contact-title" text={title} className="mt-4 text-h2 text-navy" />
          <p className="mt-5 max-w-[44ch] text-navy/72" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            {intro}
          </p>

          <ul className="mt-10" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            <li className={row}>
              <span className={icon}>
                <PhoneIcon size={18} />
              </span>
              <div className="flex flex-col">
                <span className="text-small text-navy/60">Call</span>
                {site.phones.map((p) => (
                  <TrackedLink key={p} href={telHref(p)} event="call_click" location="contact" className="w-fit font-medium text-navy hover:text-blue">
                    {p}
                  </TrackedLink>
                ))}
              </div>
            </li>
            <li className={row}>
              <span className={icon}>
                <WhatsAppIcon size={18} />
              </span>
              <div className="flex flex-col">
                <span className="text-small text-navy/60">WhatsApp</span>
                <TrackedLink href={whatsappHref(pageName)} event="whatsapp_click" location="contact" className="w-fit font-medium text-navy hover:text-blue">
                  Chat on WhatsApp
                </TrackedLink>
              </div>
            </li>
            <li className={row}>
              <span className={icon}>
                <MailIcon size={18} />
              </span>
              <div className="flex flex-col">
                <span className="text-small text-navy/60">Email</span>
                <TrackedLink href={`mailto:${site.email}`} event="email_click" location="contact" className="w-fit font-medium text-navy hover:text-blue">
                  {site.email}
                </TrackedLink>
              </div>
            </li>
            <li className={`${row} border-b`}>
              <span className={icon}>
                <PinIcon size={18} />
              </span>
              <div className="flex flex-col">
                <span className="text-small text-navy/60">Office</span>
                <span className="max-w-[40ch] text-navy">{fullAddress}</span>
              </div>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <ContactForm options={requirementOptions} defaultRequirement={defaultRequirement} pageName={pageName} presets={presets} />
        </div>
      </div>
    </section>
  );
}
