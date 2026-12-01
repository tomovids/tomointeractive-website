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

/**
 * Touch devices. Used to skip the expensive effects — continuous SVG path
 * morphing, large animated blurs, smooth-scroll hijacking — which cost far
 * more on a phone than they add visually.
 */
export function isCoarsePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

/**
 * Calls `onEnter` / `onLeave` as the element crosses the viewport, so looping
 * animations can be parked while off screen instead of burning frames.
 * Returns a cleanup function.
 */
export function whileVisible(
  el: Element,
  onEnter: () => void,
  onLeave: () => void
): () => void {
  if (typeof IntersectionObserver === "undefined") {
    onEnter();
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onEnter();
        else onLeave();
      }
    },
    { rootMargin: "120px" }
  );
  io.observe(el);
  return () => io.disconnect();
}
