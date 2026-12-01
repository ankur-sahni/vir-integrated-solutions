import Link from "next/link";
import type { ImageKey } from "@/config/images";
import { Media, MediaMorph } from "./Media";
import { ArrowRightIcon } from "./icons";

// "md" is wide only while the card spans a two-column tablet row; on desktop it rejoins the 4:3 grid.
const WIDE = { md: "md:aspect-[2/1] lg:aspect-[4/3]", lg: "lg:aspect-[2/1]" } as const;

type Props = {
  href: string;
  title: string;
  text: string;
  media: ImageKey;
  sizes: string;
  index?: number;
  className?: string;
  /** Breakpoint at which the card spans a wide column and switches to a 2:1 image. */
  wideFrom?: "md" | "lg";
  /** Slug of the page this card opens; its media morphs into that page's hero. */
  morph?: string;
};

export function Card({ href, title, text, media, sizes, index = 0, className = "", wideFrom, morph }: Props) {
  return (
    <div data-reveal style={{ "--i": index } as React.CSSProperties} className={className}>
      <Link href={href} className="card group h-full">
        <MediaMorph id={morph}>
          <div className={`card-media media-field ${wideFrom ? WIDE[wideFrom] : ""}`}>
            <div className="card-media-inner">
              <Media media={media} sizes={sizes} />
            </div>
          </div>
        </MediaMorph>
        <div className="relative flex-1 px-6 pt-5 pb-6">
          <h3 className="text-h3 text-navy">{title}</h3>
          <p className="mt-1.5 pr-8 text-[0.9375rem] leading-normal text-navy/70">{text}</p>
          <ArrowRightIcon size={20} className="card-arrow absolute right-5 bottom-7 text-blue" />
        </div>
        <span className="card-cursor rounded-control bg-white px-3 py-1.5 text-small font-medium text-navy shadow-md" aria-hidden>
          View
        </span>
      </Link>
    </div>
  );
}
