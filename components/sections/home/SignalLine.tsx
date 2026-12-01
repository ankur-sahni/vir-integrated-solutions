"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Hairline the 4S pulse travels along; measures its own run length so the pulse ends on the last node. */
export function SignalLine({ children, count }: { children: ReactNode; count: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const horizontal = window.matchMedia("(min-width: 1024px)").matches;
      const last = el.querySelectorAll<HTMLElement>(".signal-node")[count - 1];
      if (!last) return;
      const box = el.getBoundingClientRect();
      const node = last.getBoundingClientRect();
      const run = horizontal ? node.left - box.left : node.top - box.top;
      el.style.setProperty("--signal-run", `${Math.round(run)}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [count]);

  return (
    <div ref={ref} data-signal className="relative mt-16 lg:mt-20">
      <span className="absolute top-0 bottom-0 left-[5.5px] w-px bg-[var(--hairline)] md:max-lg:hidden lg:inset-x-0 lg:top-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" aria-hidden />
      <span
        className="signal-pulse absolute top-0 left-0 h-16 w-px md:max-lg:hidden -translate-y-4 bg-gradient-to-b from-transparent via-blue to-transparent lg:h-px lg:w-32 lg:translate-y-0 lg:bg-gradient-to-r"
        aria-hidden
      />
      {/* Tablets use two columns; the connecting line only reads as one column (phones) or one row (desktop). */}
      <ol className="grid gap-10 md:grid-cols-2 md:gap-x-8 lg:grid-cols-4 lg:gap-8">{children}</ol>
    </div>
  );
}
