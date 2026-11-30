"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { canUsePointerMotion } from "@/lib/motion";

const MAX_TILT = 6;

/** Tilts the rack toward the cursor and drives the grid spotlight on the surrounding hero. */
export function HeroPointer({ children, className = "" }: { children: ReactNode; className?: string }) {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tilt = tiltRef.current;
    const hero = tilt?.closest<HTMLElement>("[data-hero]");
    const spot = hero?.querySelector<HTMLElement>("[data-spotlight]");
    if (!tilt || !hero || !spot || !canUsePointerMotion()) return;

    let cleanup = () => {};
    let cancelled = false;

    import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      const rotY = gsap.quickTo(tilt, "rotationY", { duration: 1.1, ease: "expo.out" });
      const rotX = gsap.quickTo(tilt, "rotationX", { duration: 1.1, ease: "expo.out" });
      let frame = 0;

      const move = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        rotY(nx * 2 * MAX_TILT);
        rotX(-ny * 2 * MAX_TILT);
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
          hero.style.setProperty("--my", `${e.clientY - r.top}px`);
        });
      };
      const enter = () => spot.classList.add("hero-spotlight-on");
      const leave = () => {
        spot.classList.remove("hero-spotlight-on");
        rotY(0);
        rotX(0);
      };

      hero.addEventListener("pointermove", move);
      hero.addEventListener("pointerenter", enter);
      hero.addEventListener("pointerleave", leave);
      cleanup = () => {
        cancelAnimationFrame(frame);
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerenter", enter);
        hero.removeEventListener("pointerleave", leave);
        gsap.killTweensOf(tilt);
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div className={`hero-stage ${className}`}>
      <div ref={tiltRef} className="hero-tilt">
        {children}
      </div>
    </div>
  );
}
