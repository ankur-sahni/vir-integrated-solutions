import Image from "next/image";
import { ViewTransition, type ReactNode } from "react";
import { image, type ImageKey } from "@/config/images";
import { DeviceArt } from "@/components/art/DeviceArt";

/** A render (or its drawn placeholder) filling its positioned parent. */
export function Media({ media, sizes, priority = false }: { media: ImageKey; sizes: string; priority?: boolean }) {
  const slot = image(media);
  if (slot.src) return <Image src={slot.src} alt={slot.alt} fill sizes={sizes} priority={priority} className="media-photo object-cover" />;
  return slot.art ? <DeviceArt kind={slot.art} className="size-full p-[6%]" /> : null;
}

/** Pairs a card's media with the page hero it opens, so the browser morphs one into the other. */
export function MediaMorph({ id, children }: { id?: string; children: ReactNode }) {
  if (!id) return children;
  return (
    <ViewTransition name={`media-${id}`} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
