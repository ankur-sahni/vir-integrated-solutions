import Link from "next/link";
import { whatsappHref } from "@/config/site";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/motion/Magnetic";
import { CircuitTraces } from "./hero/CircuitTraces";
import { HeroPointer } from "./hero/HeroPointer";
import { ServerStack } from "./hero/ServerStack";
import "./hero/hero.css";

export function Hero() {
  return (
    <section
      data-hero
      aria-labelledby="hero-title"
      className="relative isolate -mt-[var(--header-h)] overflow-clip bg-navy text-white lg:min-h-[min(calc(100svh-var(--strip-h)),1080px)]"
    >
      <div className={`absolute inset-0 -z-10 hero-grid`} aria-hidden />
      <div data-spotlight className={`absolute inset-0 -z-10 hero-spotlight`} aria-hidden />
      <div className="absolute inset-0 -z-10" aria-hidden>
        <CircuitTraces />
      </div>

      <div className="container-x grid items-center gap-10 pt-[calc(var(--header-h)+40px)] pb-16 lg:min-h-[inherit] lg:grid-cols-12 lg:gap-8 lg:pt-[var(--header-h)] lg:pb-0">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className={`eyebrow text-blue-on-dark hero-fade-up`}>IT Infrastructure · North India</p>
          <h1 id="hero-title" className="mt-5 text-display font-semibold text-white max-[359px]:text-[2.5rem]">
            <span className="hero-line">
              <span className="hero-line-inner">Data centres,</span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner">built right.</span>
            </span>
          </h1>
          <p className={`mt-6 max-w-[40ch] text-white/75 hero-fade-up`} style={{ "--d": 1 } as React.CSSProperties}>
            Sales, Solution, Services and Support for corporates and enterprises.
          </p>
          <div className={`mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 hero-fade-up`} style={{ "--d": 2 } as React.CSSProperties}>
            <Magnetic>
              <TrackedLink href={whatsappHref()} event="whatsapp_click" location="hero" className={buttonClass("primary", "lg")}>
                <WhatsAppIcon size={20} />
                Chat on WhatsApp
              </TrackedLink>
            </Magnetic>
            <Link
              href="/solutions"
              className="group inline-flex min-h-11 items-center gap-2 font-medium text-white/90 transition-colors hover:text-white"
            >
              Explore solutions
              <ArrowRightIcon size={18} className="text-blue-on-dark transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <HeroPointer className="mx-auto w-full max-w-[420px] sm:max-w-[480px] lg:col-span-6 lg:max-w-none">
          <ServerStack className="mx-auto h-auto w-full lg:h-[min(calc(100svh-var(--strip-h)-var(--header-h)-96px),720px)] lg:w-auto" />
        </HeroPointer>
      </div>
    </section>
  );
}
