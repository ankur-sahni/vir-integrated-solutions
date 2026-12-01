import { brands } from "@/data/brands";
import { MarqueeSpeed } from "./MarqueeSpeed";

export function BrandsMarquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {brands.map((b) => (
        <li key={b} className="px-8 font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.75rem)] font-semibold tracking-[-0.02em] whitespace-nowrap text-navy/60 lg:px-12">
          {b}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="brands-title" className="overflow-clip border-y border-[var(--hairline)] bg-white py-12 md:py-16 lg:py-24">
      <div className="container-x">
        <h2 id="brands-title" className="eyebrow text-center font-sans text-blue" data-reveal>
          Brands we supply
        </h2>
      </div>
      <div className="marquee mt-8 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] lg:mt-10">
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <MarqueeSpeed />
    </section>
  );
}
