import Link from "next/link";
import { site, telHref, whatsappHref } from "@/config/site";
import { RevealText } from "@/components/ui/RevealText";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/motion/Magnetic";

type Props = {
  title?: string;
  pageName?: string;
  /** Key the Contact page uses to pre-select the enquiry's Requirement. */
  enquiryFor?: string;
};

export function CtaBand({ title = "Talk to our team.", pageName, enquiryFor }: Props) {
  const enquiryHref = enquiryFor ? `/contact?for=${enquiryFor}` : "/contact";
  return (
    <section aria-labelledby="cta-title" className="bg-white py-12 md:py-16 lg:py-24">
      <div className="container-x">
        <div className="relative isolate overflow-clip rounded-panel bg-navy px-6 py-12 text-white sm:px-12 sm:py-14 lg:px-20 lg:py-20">
          <div
            className="absolute -top-1/2 right-[-10%] -z-10 aspect-square w-[70%] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--blue)_32%,transparent),transparent_65%)]"
            aria-hidden
          />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-6">
              <RevealText id="cta-title" text={title} className="text-h2 text-white" />
              <p className="mt-5 max-w-[42ch] text-white/72" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
                Message or call us. We reply within one business day.
              </p>
            </div>
            <div className="flex flex-col gap-5 lg:col-span-6 lg:items-end" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <Magnetic>
                  <TrackedLink href={whatsappHref(pageName)} event="whatsapp_click" location="cta-band" className={buttonClass("primary", "lg")}>
                    <WhatsAppIcon size={20} />
                    Chat on WhatsApp
                  </TrackedLink>
                </Magnetic>
                <TrackedLink href={telHref(site.phones[0])} event="call_click" location="cta-band" className={buttonClass("ghost-dark", "lg")}>
                  <PhoneIcon size={18} />
                  Call now
                </TrackedLink>
              </div>
              <Link href={enquiryHref} className="group inline-flex min-h-11 items-center gap-2 font-medium text-white/85 hover:text-white">
                Or send an enquiry
                <ArrowRightIcon size={18} className="text-blue-on-dark transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
