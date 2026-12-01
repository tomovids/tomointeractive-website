"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, isCoarsePointer } from "@/lib/motion";

/**
 * Drives page scrolling through Lenis and keeps ScrollTrigger in step with it.
 *
 * Lenis is imported dynamically and only on devices that will actually use it,
 * so phones never download, parse or run it. Touch devices already have better
 * native momentum scrolling, and a per-frame scroll callback there is pure cost
 * — that is where the mobile lag came from.
 *
 * Inertia is deliberately light (lerp 0.1, no multiplier change): the brief
 * asks for smooth scrolling without hijacking, so wheel distance still maps
 * 1:1 to page distance.
 */
export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Tells the inline failsafe in <head> that the client runtime is alive.
    document.documentElement.setAttribute("data-anim-ready", "");

    if (prefersReducedMotion() || isCoarsePointer()) {
      // Native scrolling only; ScrollTrigger still works off window scroll.
      ScrollTrigger.refresh();
      return;
    }

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;

      const lenis = new Lenis({
        lerp: 0.1,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();

      cleanup = () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
