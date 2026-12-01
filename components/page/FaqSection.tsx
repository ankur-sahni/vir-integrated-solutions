import type { Faq } from "@/types/content";
import { RevealText } from "@/components/ui/RevealText";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import "./page.css";

export function FaqSection({ faqs, className = "bg-white" }: { faqs: Faq[]; className?: string }) {
  return (
    <section aria-labelledby="faq-title" className={`py-16 md:py-24 lg:py-32 ${className}`}>
      <JsonLd data={faqSchema(faqs)} />
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="eyebrow text-blue" data-reveal>
            FAQ
          </p>
          <RevealText id="faq-title" text="Common questions." className="mt-4 text-h2 text-navy" />
        </div>
        <div className="border-t border-navy/12 lg:col-span-8" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          {faqs.map((f) => (
            <details key={f.q} name="faq" className="faq border-b border-navy/12">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 font-display text-[1.0625rem] font-medium text-navy transition-colors hover:text-blue sm:text-lg">
                {f.q}
                <span
                  className="faq-icon relative size-5 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-full before:-translate-y-1/2 before:rounded-full before:bg-blue after:absolute after:top-0 after:left-1/2 after:h-full after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-blue"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[62ch] pr-11 pb-6 text-navy/72">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
