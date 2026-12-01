import { SectionHeading } from "@/components/ui/SectionHeading";

type Step = { title: string; text: string };

/** Numbered steps on a hairline, read left to right on desktop and top to bottom on phones. */
export function StepList({ id, eyebrow, title, steps, className = "bg-white" }: { id: string; eyebrow: string; title: string; steps: Step[]; className?: string }) {
  const cols = steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
  return (
    <section aria-labelledby={id} className={`py-16 md:py-24 lg:py-32 ${className}`}>
      <div className="container-x">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} />
        <ol className={`mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 ${cols}`}>
          {steps.map((step, i) => (
            <li key={step.title} className="relative border-t border-navy/12 pt-7" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span className="absolute -top-px left-0 h-0.5 w-10 bg-blue" aria-hidden />
              <span className="font-display text-small font-medium tracking-[0.08em] text-blue">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-h3 text-navy">{step.title}</h3>
              <p className={`mt-2 max-w-[34ch] text-navy/70 ${steps.length === 5 ? "lg:text-[0.9375rem]" : ""}`}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
