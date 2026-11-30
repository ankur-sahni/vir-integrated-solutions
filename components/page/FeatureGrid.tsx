import type { ReactNode } from "react";

type Feature = { title: string; text: string };

/** Short title-and-line blocks, e.g. a solution's capabilities. */
export function FeatureGrid({ items, heading, className = "bg-white" }: { items: Feature[]; heading: ReactNode; className?: string }) {
  return (
    <section className={`py-24 lg:py-32 ${className}`}>
      <div className="container-x">
        {heading}
        <ul className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-14">
          {items.map((item, i) => (
            <li key={item.title} data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-control bg-mist font-display text-small font-semibold text-blue">
                {i + 1}
              </span>
              <h3 className="mt-5 text-h3 text-navy">{item.title}</h3>
              <p className="mt-2 max-w-[42ch] text-navy/70">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
