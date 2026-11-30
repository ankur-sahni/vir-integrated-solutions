import Link from "next/link";
import { solutions } from "@/data/solutions";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";

// 3 + 2 on desktop: the first row spans two of six columns, the second row three.
const span = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3"];

export function SolutionsSection() {
  return (
    <section aria-labelledby="solutions-title" className="bg-mist py-24 lg:py-36">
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
        <SolutionGrid className="mt-14 lg:mt-16" />
      </div>
    </section>
  );
}

export function SolutionGrid({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6 ${className}`}>
      {solutions.map((s, i) => (
        <Card
          key={s.slug}
          href={`/solutions/${s.slug}`}
          title={s.name}
          text={s.summary}
          media={s.cardImage}
          morph={s.slug}
          index={i % 3}
          wideFrom={i === 4 ? "md" : i === 3 ? "lg" : undefined}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className={`${span[i]} ${i === 4 ? "md:col-span-2 lg:col-span-3" : ""}`}
        />
      ))}
    </div>
  );
}
