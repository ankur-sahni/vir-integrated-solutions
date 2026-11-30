"use client";

import { useState } from "react";
import { fullAddress, site } from "@/config/site";
import { buttonClass } from "@/components/ui/button";
import { PinIcon } from "@/components/ui/icons";

const query = encodeURIComponent(`${site.name}, ${fullAddress}`);

/** Google Maps loads only after a click, keeping its scripts and cookies off the page until asked for. */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative min-h-[400px] overflow-clip rounded-panel bg-navy sm:aspect-[16/9] sm:min-h-0 lg:aspect-[21/9]">
      {loaded ? (
        <iframe
          title={`Map showing ${site.name}`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="media-field absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center text-white">
          <span className="flex size-14 items-center justify-center rounded-full bg-white/10 text-blue-on-dark ring-1 ring-white/15">
            <PinIcon size={24} />
          </span>
          <p className="max-w-[40ch] text-white/80">{fullAddress}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setLoaded(true)} className={buttonClass("secondary-dark", "md")}>
              Show map
            </button>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("ghost-dark", "md")}
            >
              Open in Google Maps
            </a>
          </div>
          <p className="text-small text-white/55">Showing the map loads content from Google.</p>
        </div>
      )}
    </div>
  );
}
