import Image from "next/image";
import Link from "next/link";
import { image, type ImageKey } from "@/config/images";
import { DeviceArt } from "@/components/art/DeviceArt";
import { ArrowRightIcon } from "./icons";

const WIDE = { md: "md:aspect-[2/1]", lg: "lg:aspect-[2/1]" } as const;

type Props = {
  href: string;
  title: string;
  text: string;
  media: ImageKey;
  sizes: string;
  index?: number;
  className?: string;
  /** Breakpoint from which the card spans a wide column and switches to a 2:1 image. */
  wideFrom?: "md" | "lg";
};

export function Card({ href, title, text, media, sizes, index = 0, className = "", wideFrom }: Props) {
  const slot = image(media);
  return (
    <div data-reveal style={{ "--i": index } as React.CSSProperties} className={className}>
    <Link href={href} className="card group h-full">
      <div className={`card-media ${wideFrom ? WIDE[wideFrom] : ""}`}>
        <div className="card-media-inner">
          {slot.src ? (
            <Image src={slot.src} alt={slot.alt} fill sizes={sizes} className="object-cover" />
          ) : (
            slot.art && <DeviceArt kind={slot.art} className="size-full p-[6%]" />
          )}
        </div>
      </div>
      <div className="relative flex-1 px-6 pt-5 pr-12 pb-6">
        <h3 className="text-h3 text-navy">{title}</h3>
        <p className="mt-1.5 text-[0.9375rem] leading-normal text-navy/70">{text}</p>
        <ArrowRightIcon size={20} className="card-arrow absolute right-5 bottom-7 text-blue" />
      </div>
      <span className="card-cursor rounded-control bg-white px-3 py-1.5 text-small font-medium text-navy shadow-md" aria-hidden>
        View
      </span>
    </Link>
    </div>
  );
}
