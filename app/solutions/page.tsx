import type { Metadata } from "next";
import { processSteps } from "@/data/process";
import { PageHero } from "@/components/page/PageHero";
import { StepList } from "@/components/page/StepList";
import { CtaBand } from "@/components/page/CtaBand";
import { SolutionGrid } from "@/components/sections/home/SolutionsSection";

export const metadata: Metadata = {
  title: "IT Infrastructure Solutions in Chandigarh & Mohali",
  description:
    "Data centres, networking and security, surveillance, power and software for corporates and enterprises across North India, planned and installed end to end.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/solutions", label: "Solutions" },
        ]}
        eyebrow="Solutions"
        title="Everything your IT runs on."
        text="Five solutions, designed, supplied, installed and supported by one team."
        pageName="your solutions"
        media="solution-data-centre"
      />
      <section aria-labelledby="all-solutions" className="bg-mist py-24 lg:py-32">
        <h2 id="all-solutions" className="sr-only">
          All solutions
        </h2>
        <div className="container-x">
          <SolutionGrid />
        </div>
      </section>
      <StepList id="process-title" eyebrow="How we deliver" title="One process, every project." steps={processSteps} />
      <CtaBand pageName="your solutions" />
    </>
  );
}
