import { site, telHref } from "@/config/site";
import { WhatsAppLink } from "./PageName";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

/** Sticky Call + WhatsApp bar under 768px; a single floating WhatsApp button above it and on short landscape screens. */
export function ContactDock() {
  return (
    <aside aria-label="Quick contact">
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-[var(--hairline)] bg-white/90 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden short-landscape:hidden">
        <TrackedLink href={telHref(site.phones[0])} event="call_click" location="mobile-bar" className={buttonClass("secondary", "md", "h-12")}>
          <PhoneIcon size={18} />
          Call now
        </TrackedLink>
        <WhatsAppLink location="mobile-bar" className={buttonClass("whatsapp", "md", "h-12")}>
          <WhatsAppIcon size={18} />
          WhatsApp
        </WhatsAppLink>
      </div>

      <WhatsAppLink
        location="floating"
        aria-label="Chat on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-navy shadow-md transition-transform duration-300 ease-out-expo hover:-translate-y-1 md:flex short-landscape:flex"
      >
        <WhatsAppIcon size={26} />
      </WhatsAppLink>
    </aside>
  );
}
