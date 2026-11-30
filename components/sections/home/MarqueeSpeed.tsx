"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Nudges the marquee's playback rate with scroll speed, easing back to normal. */
export function MarqueeSpeed() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const track = document.querySelector<HTMLElement>(".marquee-track");
    const anim = track?.getAnimations()[0];
    if (!anim) return;

    let lastY = window.scrollY;
    let rate = 1;
    let frame = 0;
    const tick = () => {
      const y = window.scrollY;
      const target = 1 + Math.min(3, Math.abs(y - lastY) / 12);
      lastY = y;
      rate += (target - rate) * 0.08;
      anim.playbackRate = rate;
      frame = Math.abs(rate - 1) > 0.01 ? requestAnimationFrame(tick) : 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
