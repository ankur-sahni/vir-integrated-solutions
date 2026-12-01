import Link from "next/link";
import { solutions } from "@/data/solutions";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";

// 3 + 2 on desktop with equal cards: the second row is centred in the six-column grid.
const span = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2 lg:col-start-2", "md:col-span-2 lg:col-span-2"];

export function SolutionsSection() {
  return (
    <section aria-labelledby="solutions-title" className="bg-mist py-16 md:py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          id="solutions-title"
          eyebrow="Solutions"
          title="Everything your IT runs on."
          action={
            <Link href="/solutions" className="group inline-flex min-h-11 items-center gap-2 font-medium text-blue">
              All solutions
              <ArrowRightIcon size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />
        <SolutionGrid swipe className="mt-14 lg:mt-16" />
      </div>
    </section>
  );
}

// On the home page, phones get the same snap row as products instead of five full-height cards.
const SWIPE = "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:gap-5 md:overflow-visible md:px-0 md:pb-0";

export function SolutionGrid({ className = "", swipe = false }: { className?: string; swipe?: boolean }) {
  return (
    <div className={`${swipe ? SWIPE : "grid gap-5"} md:grid-cols-2 lg:grid-cols-6 lg:gap-6 ${className}`}>
      {solutions.map((s, i) => (
        <Card
          key={s.slug}
          href={`/solutions/${s.slug}`}
          title={s.name}
          text={s.summary}
          media={s.cardImage}
          morph={s.slug}
          index={i % 3}
          wideFrom={i === 4 ? "md" : undefined}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className={`${span[i]} ${swipe ? "w-[86%] shrink-0 snap-start md:w-auto" : ""}`}
        />
      ))}
    </div>
  );
}
