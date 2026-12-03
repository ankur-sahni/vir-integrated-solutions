import { processSteps } from "@/data/process";
import { RevealText } from "@/components/ui/RevealText";
import { RackIllustration } from "@/components/sections/hero/RackIllustration";
import { StoryMotion } from "./StoryMotion";
import "./story.css";

export function DataCentreStory() {
  return (
    <div className="story-track">
      <section id="build-story" aria-labelledby="story-title" className="story relative isolate overflow-clip bg-navy text-white">
        <div className="story-grid absolute inset-0 -z-10" aria-hidden />
        <div className="container-x grid gap-14 py-16 md:py-24 lg:min-h-[min(calc(100svh-var(--header-h)),1000px)] lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-8">
          <div className="lg:col-span-5">
            <p className="eyebrow text-blue-on-dark" data-reveal>
              How we build
            </p>
            <RevealText id="story-title" text="From empty rack to live." className="mt-4 text-h2 text-white" />

            <ol className="story-steps relative mt-10 lg:mt-8">
              <span className="story-track absolute top-2 bottom-2 left-[5.5px] w-px bg-[var(--hairline-on-dark)]" aria-hidden>
                <span className="story-fill absolute inset-0 origin-top bg-blue-on-dark" />
              </span>
              {processSteps.map((step, i) => (
                <li
                  key={step.title}
                  data-step-item={i}
                  data-reveal
                  style={{ "--i": i } as React.CSSProperties}
                  className="story-step relative pb-7 pl-10 last:pb-0 lg:pb-[clamp(10px,1.8svh,28px)]"
                >
                  <span className="story-dot absolute top-[0.55em] left-0 size-3 rounded-full border-2 border-blue-on-dark bg-navy" aria-hidden />
                  <h3 className="font-display text-h3 font-semibold text-white">
                    <span className="mr-3 text-small font-medium text-blue-on-dark">{String(i + 1).padStart(2, "0")}</span>
                    {step.title}
                  </h3>
                  {/* The client's step lines are long; on desktop they take the full column at a slightly smaller size so the story still fits one screen. */}
                  <p className="mt-1 max-w-[40ch] text-white/85 lg:max-w-none lg:text-[0.9375rem] lg:leading-normal">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <RackIllustration
              variant="story"
              className="mx-auto h-auto w-full max-w-[440px] lg:h-[min(calc(100svh-var(--header-h)-120px),680px)] lg:w-auto lg:max-w-none"
            />
          </div>
        </div>
        <StoryMotion targetId="build-story" />
      </section>
    </div>
  );
}
