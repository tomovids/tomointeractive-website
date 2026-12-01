/** Shared motion tokens — keep timings consistent across every animation. */
export const EASE = {
  /** Decelerating, for entrances. */
  out: "power3.out",
  /** Overshoots slightly, for playful pops. */
  spring: "back.out(1.7)",
  /** Gentle, for ambient/looping motion. */
  soft: "sine.inOut",
} as const;

export const DUR = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
  intro: 1.0,
} as const;

/** Honour the OS "reduce motion" setting. Checked at call time, not import. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
