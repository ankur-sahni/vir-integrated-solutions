"use client";

import { useLayoutEffect } from "react";
import { processSteps } from "@/data/process";

const LAYERS = processSteps.map((s) => s.layer);
const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** Pins the story on desktop and slides each rack layer in as its step comes up. Below 1024px the section stays static. */
export function StoryMotion({ targetId }: { targetId: string }) {
  // Layout effect so the pin spacer GSAP wraps around the section is removed before React detaches it on navigation.
  useLayoutEffect(() => {
    const section = document.getElementById(targetId);
    if (!section || !window.matchMedia(PIN_QUERY).matches) return;

    let cancelled = false;
    let revert = () => {};

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 76;
        const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });
        LAYERS.forEach((layer, i) => {
          const els = section.querySelectorAll(`[data-layer="${layer}"]`);
          tl.fromTo(els, { x: 120, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.18 }, i);
        });
        tl.to({}, { duration: 0.8 });

        section.setAttribute("data-pinned", "");
        section.setAttribute("data-step", "0");

        ScrollTrigger.create({
          trigger: section,
          start: `top ${header}px`,
          end: () => `+=${window.innerHeight * 4}`,
          pin: true,
          scrub: 0.6,
          animation: tl,
          // Pinned content never moves, so lower items could sit below the reveal threshold forever.
          onEnter: () => section.querySelectorAll("[data-reveal], .reveal-words").forEach((el) => el.setAttribute("data-in", "")),
          onUpdate: (self) => {
            const step = Math.min(LAYERS.length - 1, Math.floor(self.progress * (LAYERS.length + 0.6)));
            section.setAttribute("data-step", String(step));
            section.style.setProperty("--p", self.progress.toFixed(3));
            section.toggleAttribute("data-powered", self.progress > 0.9);
          },
        });
      }, section);

      revert = () => {
        ctx.revert();
        section.removeAttribute("data-pinned");
        section.removeAttribute("data-powered");
      };
    });

    return () => {
      cancelled = true;
      revert();
    };
  }, [targetId]);

  return null;
}
