import { fullAddress, site, telHref, whatsappHref } from "@/config/site";
import { requirementOptions } from "@/config/enquiry";
import { RevealText } from "@/components/ui/RevealText";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { ArrowRightIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { ContactForm } from "@/components/forms/ContactForm";
import "./contact.css";

type Props = {
  pageName?: string;
  defaultRequirement?: string;
  presets?: Record<string, string>;
  eyebrow?: string;
  title?: string;
  intro?: string;
};

const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${fullAddress}`)}`;

export function ContactSection({
  pageName = "your services",
  defaultRequirement,
  presets,
  eyebrow = "Contact",
  title = "Let's plan your setup.",
  intro = "Tell us what you need and we'll plan it with you.",
}: Props) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-section py-16 md:py-24 lg:py-32">
      <div className="container-x grid gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="contact-panel relative isolate flex min-w-0 flex-col overflow-clip rounded-panel bg-navy p-5 text-white sm:p-10 lg:col-span-5 lg:p-12" data-reveal>
          <p className="eyebrow text-blue-on-dark">{eyebrow}</p>
          <RevealText id="contact-title" text={title} className="mt-4 text-h2 text-white" />
          <p className="mt-5 max-w-[40ch] text-white/75">{intro}</p>
          <p className="mt-6 inline-flex items-center gap-3 text-small text-white/85">
            <span className="contact-led" aria-hidden />
            We reply within one business day.
          </p>

          <ul className="mt-10 grid gap-3">
            <li className="contact-channel">
              <span className="contact-icon">
                <PhoneIcon size={20} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-small text-white/65">Call</span>
                {site.phones.map((p) => (
                  <TrackedLink key={p} href={telHref(p)} event="call_click" location="contact" className="contact-value inline-flex min-h-11 w-fit items-center hover:text-blue-on-dark xl:min-h-8">
                    {p}
                  </TrackedLink>
                ))}
              </span>
            </li>
            <li>
              <TrackedLink href={whatsappHref(pageName)} event="whatsapp_click" location="contact" className="contact-channel contact-channel-link">
                <span className="contact-icon contact-icon-whatsapp">
                  <WhatsAppIcon size={20} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-small text-white/65">WhatsApp</span>
                  <span className="contact-value">Chat on WhatsApp</span>
                </span>
                <ArrowRightIcon size={20} className="contact-arrow ml-auto shrink-0" />
              </TrackedLink>
            </li>
            <li>
              <TrackedLink href={`mailto:${site.email}`} event="email_click" location="contact" className="contact-channel contact-channel-link">
                <span className="contact-icon">
                  <MailIcon size={20} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-small text-white/65">Email</span>
                  <span className="contact-value truncate">{site.email}</span>
                </span>
                <ArrowRightIcon size={20} className="contact-arrow ml-auto shrink-0" />
              </TrackedLink>
            </li>
          </ul>

          <div className="mt-auto pt-10">
            <div className="flex items-start gap-3 border-t border-white/12 pt-6">
              <PinIcon size={18} className="mt-0.5 shrink-0 text-blue-on-dark" />
              <div>
                <p className="max-w-[44ch] text-[0.9375rem] text-white/75 sm:text-small">{fullAddress}</p>
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex min-h-11 items-center gap-1.5 text-small font-medium text-blue-on-dark hover:text-white"
                >
                  Get directions
                  <ArrowRightIcon size={16} className="-rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7 [&>*]:h-full" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <ContactForm options={requirementOptions} defaultRequirement={defaultRequirement} pageName={pageName} presets={presets} />
        </div>
      </div>
    </section>
  );
}
