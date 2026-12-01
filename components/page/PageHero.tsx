import { ViewTransition, type ReactNode } from "react";
import { site, telHref, whatsappHref } from "@/config/site";
import type { ImageKey } from "@/config/images";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Media, MediaMorph } from "@/components/ui/Media";
import { Magnetic } from "@/components/motion/Magnetic";
import { HeroPointer } from "@/components/sections/hero/HeroPointer";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import "@/components/sections/hero/hero.css";
import "./page.css";

type Props = {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  text: string;
  /** Name used in the WhatsApp pre-fill. */
  pageName?: string;
  media?: ImageKey;
  /** Slug shared with the card that links here, so its media morphs into this hero. */
  morph?: string;
  /** Hide the WhatsApp and Call buttons, e.g. on the privacy policy. */
  actions?: boolean;
  /** Custom art for the right column when the page has no media, e.g. the coverage map on Contact. */
  aside?: ReactNode;
};

export function PageHero({ crumbs, eyebrow, title, text, pageName, media, morph, actions = true, aside }: Props) {
  const split = Boolean(media || aside);
  return (
    <section data-hero aria-labelledby="page-title" className="relative isolate -mt-[var(--header-h)] overflow-clip bg-navy text-white">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden />
      <div data-spotlight className="hero-spotlight absolute inset-0 -z-10" aria-hidden />

      <div
        className={`container-x grid items-center gap-12 pt-[calc(var(--header-h)+32px)] pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-[calc(var(--header-h)+40px)] lg:pb-20 ${
          split ? "lg:min-h-[min(calc(100svh-var(--strip-h)),760px)]" : ""
        }`}
      >
        <ViewTransition enter="page-in" exit="page-out" default="none">
          <div className={split ? "lg:col-span-6" : "lg:col-span-9"}>
            <div className="hero-fade-up">
              <Breadcrumbs crumbs={crumbs} />
            </div>
            <p className="eyebrow mt-8 text-blue-on-dark hero-fade-up lg:mt-10">{eyebrow}</p>
            <h1 id="page-title" className="mt-4 text-title font-semibold text-balance text-white">
              <span className="hero-line">
                <span className="hero-line-inner">{title}</span>
              </span>
            </h1>
            <p className="mt-6 max-w-[44ch] text-white/75 hero-fade-up" style={{ "--d": 1 } as React.CSSProperties}>
              {text}
            </p>
            {actions && (
              <div className="mt-9 flex flex-wrap items-center gap-3 hero-fade-up sm:gap-4" style={{ "--d": 2 } as React.CSSProperties}>
                <Magnetic>
                  <TrackedLink href={whatsappHref(pageName)} event="whatsapp_click" location="page-hero" className={buttonClass("primary", "lg")}>
                    <WhatsAppIcon size={20} />
                    Chat on WhatsApp
                  </TrackedLink>
                </Magnetic>
                <TrackedLink href={telHref(site.phones[0])} event="call_click" location="page-hero" className={buttonClass("ghost-dark", "lg")}>
                  <PhoneIcon size={18} />
                  Call now
                </TrackedLink>
              </div>
            )}
          </div>
        </ViewTransition>

        {media && (
          <HeroPointer className="mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-none">
            <MediaMorph id={morph}>
              <div className="page-hero-media media-field media-field-dark hero-fade-up" style={{ "--d": 1 } as React.CSSProperties}>
                <Media media={media} sizes="(min-width: 1024px) 45vw, 92vw" priority />
              </div>
            </MediaMorph>
          </HeroPointer>
        )}
        {!media && aside && (
          <div className="mx-auto w-full max-w-[560px] hero-fade-up lg:col-span-6 lg:max-w-none" style={{ "--d": 1 } as React.CSSProperties}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
