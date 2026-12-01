import { whyVir } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyVir() {
  return (
    <section aria-labelledby="why-title" className="bg-mist py-16 md:py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading id="why-title" eyebrow="Why VIR" title="Why teams choose VIR." />
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {whyVir.map((item, i) => (
            <li key={item.title} className="border-t border-navy/12 pt-8" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span className="font-display text-[3.5rem] leading-none font-semibold tracking-[-0.04em] text-blue">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-h3 text-navy">{item.title}</h3>
              <p className="mt-2 max-w-[32ch] text-navy/70">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
