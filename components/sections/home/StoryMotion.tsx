"use client";

import { useLayoutEffect } from "react";
import { processSteps } from "@/data/process";
import { onSmoothScroll } from "@/lib/motion";

const LAYERS = processSteps.map((s) => s.layer);
const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** Holds the story in place on desktop (CSS sticky) and slides each rack layer in as its step comes up. Below 1024px, or when the story is taller than the window, the section stays static. */
export function StoryMotion({ targetId }: { targetId: string }) {
  // Layout effect so the scroll trigger is gone before React detaches the section on navigation.
  useLayoutEffect(() => {
    const section = document.getElementById(targetId);
    if (!section || !window.matchMedia(PIN_QUERY).matches) return;
    // Short windows (or large text) make the story taller than the screen; pinning it there would crop it.
    const header = document.querySelector("header")?.getBoundingClientRect().height ?? 76;
    if (section.offsetHeight > window.innerHeight - header + 1) return;

    let cancelled = false;
    let revert = () => {};

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });
        LAYERS.forEach((layer, i) => {
          const els = section.querySelectorAll(`[data-layer="${layer}"]`);
          tl.fromTo(els, { x: 120, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.18 }, i);
        });
        tl.to({}, { duration: 0.8 });

        section.setAttribute("data-pinned", "");
        section.setAttribute("data-step", "0");

        const track = section.parentElement ?? section;
        ScrollTrigger.create({
          trigger: track,
          start: `top ${header}px`,
          end: () => `+=${track.offsetHeight - section.offsetHeight}`,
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

      const offSmooth = onSmoothScroll(ScrollTrigger.update);

      revert = () => {
        offSmooth();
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
