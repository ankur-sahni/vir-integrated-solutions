import { fourS } from "@/data/process";
import { RevealText } from "@/components/ui/RevealText";
import { SignalLine } from "./SignalLine";

export function FourS() {
  return (
    <section aria-labelledby="four-s-title" className="bg-white py-16 md:py-24 lg:py-32">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow text-blue" data-reveal>
            The 4S approach
          </p>
          <RevealText id="four-s-title" text="One partner, four strengths." className="mt-4 text-h2 text-navy" />
        </div>

        <SignalLine count={fourS.length}>
          {fourS.map((item, i) => (
            <li key={item.title} className="relative pl-10 lg:pt-12 lg:pl-0" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span
                className="signal-node absolute top-1.5 left-0 size-3 rounded-full border-2 border-blue bg-white lg:top-0 lg:-translate-y-1/2"
                style={{ "--i": i } as React.CSSProperties}
                aria-hidden
              />
              <span className="font-display text-small font-medium tracking-[0.08em] text-blue">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-h3 text-navy">{item.title}</h3>
              <p className="mt-2 max-w-[30ch] text-navy/70">{item.text}</p>
            </li>
          ))}
        </SignalLine>
      </div>
    </section>
  );
}
