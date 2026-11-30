export const duration = { fast: 0.2, base: 0.45, slow: 0.8 } as const;
export const ease = { out: "expo.out", inOut: "power3.inOut" } as const;
export const stagger = 0.07;

export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Pointer-driven effects run only on mouse/trackpad devices with motion allowed. */
export function canUsePointerMotion() {
  return window.matchMedia(FINE_POINTER).matches && !prefersReducedMotion();
}
