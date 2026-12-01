"use client";

import { useEffect } from "react";
import { canUsePointerMotion, emitSmoothScroll } from "@/lib/motion";

/** Lenis on desktop pointer devices only; touch keeps native scroll. */
export function SmoothScroll() {
  useEffect(() => {
    if (!canUsePointerMotion() || window.innerWidth < 1024) return;
    let destroy = () => {};
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
      lenis.on("scroll", emitSmoothScroll);
      destroy = () => lenis.destroy();
    });
    return () => {
      cancelled = true;
      destroy();
    };
  }, []);

  return null;
}
