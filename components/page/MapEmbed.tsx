"use client";

import { useState } from "react";
import { fullAddress, site } from "@/config/site";
import { buttonClass } from "@/components/ui/button";
import { PinIcon } from "@/components/ui/icons";
import "./page.css";

const query = encodeURIComponent(`${site.name}, ${fullAddress}`);

const PIN = { x: 660, y: 130 };
const MINOR = Array.from({ length: 22 }, (_, i) => i * 64 - 120);

/** Stylised street map behind the address card: a street grid, main roads, a river and a route running to the office pin. */
function StreetArt() {
  return (
    <svg viewBox="0 0 1200 514" preserveAspectRatio="xMidYMid slice" className="street-art absolute inset-0 size-full" aria-hidden focusable={false}>
      <g transform="rotate(-9 600 257)">
        {MINOR.map((v) => (
          <g key={v}>
            <path d={`M${v} -200 V720`} className="street-minor" />
            <path d={`M-200 ${v} H1400`} className="street-minor" />
          </g>
        ))}
      </g>
      <path d="M-40 430 C 220 380, 380 470, 640 400 S 1040 300, 1260 340" className="street-river" />
      <path d="M-40 150 C 260 170, 520 120, 760 190 S 1080 230, 1260 170" className="street-major" />
      <path d="M300 -40 C 330 160, 270 330, 340 560" className="street-major" />
      <path d="M980 -40 C 940 140, 1010 330, 960 560" className="street-major" />
      <path d={`M300 540 C 330 420, 470 330, 560 260 S ${PIN.x - 50} ${PIN.y + 50}, ${PIN.x} ${PIN.y}`} pathLength={100} className="street-route" />
      <g transform={`translate(${PIN.x} ${PIN.y})`}>
        <circle r="10" className="street-ping" />
        <circle r="10" className="street-ping street-ping-late" />
        <circle r="9" className="street-pin" />
      </g>
    </svg>
  );
}

/** Google Maps loads only after a click, keeping its scripts and cookies off the page until asked for. */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative min-h-[600px] overflow-clip rounded-panel bg-navy sm:min-h-[460px] lg:aspect-[21/9] lg:min-h-0">
      {loaded ? (
        <iframe
          title={`Map showing ${site.name}`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="map-field absolute inset-0">
          <StreetArt />
          <div className="absolute inset-x-4 bottom-4 rounded-card bg-navy/80 p-6 text-white ring-1 ring-white/12 backdrop-blur-md sm:inset-x-6 sm:bottom-6 lg:inset-x-auto lg:top-1/2 lg:bottom-auto lg:left-12 lg:max-w-[440px] lg:-translate-y-1/2 lg:p-8">
            <span className="flex size-11 items-center justify-center rounded-full bg-white/10 text-blue-on-dark ring-1 ring-white/15">
              <PinIcon size={20} />
            </span>
            <p className="mt-4 font-display text-[1.125rem] font-semibold">{site.name}</p>
            <p className="mt-1 text-[0.9375rem] text-white/75 sm:text-small">{fullAddress}</p>
            <div className="mt-5 flex flex-wrap gap-3">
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
            <p className="mt-4 text-[0.9375rem] text-white/60 sm:text-small">Showing the map loads content from Google.</p>
          </div>
        </div>
      )}
    </div>
  );
}
