"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASE, DUR, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  /** Each string becomes one clipped line. */
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Skip ScrollTrigger and let a parent timeline drive it (the hero does). */
  manual?: boolean;
  delay?: number;
}

/**
 * Headline whose lines rise out of a clipping mask. Each line gets a real
 * overflow-hidden wrapper, so descenders are never cropped at rest.
 */
export default function MaskedHeading({
  lines,
  as = "h2",
  className = "",
  manual = false,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useEffect(() => {
    if (manual) return;
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll(".mask-line > span");

    if (prefersReducedMotion()) {
      gsap.set(targets, { y: 0 });
      return;
    }

    const anim = gsap.to(targets, {
      y: 0,
      duration: DUR.slow,
      ease: EASE.out,
      stagger: 0.09,
      delay,
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, [manual, delay]);

  const content = lines.map((line, i) => (
    <span className="mask-line" key={i}>
      <span>{line}</span>
    </span>
  ));

  // Explicit branches rather than createElement, so the ref is passed as a
  // normal JSX prop and never read during render.
  if (as === "h1") {
    return (
      <h1 ref={ref} className={className} data-reveal-mask>
        {content}
      </h1>
    );
  }
  if (as === "h3") {
    return (
      <h3 ref={ref} className={className} data-reveal-mask>
        {content}
      </h3>
    );
  }
  if (as === "p") {
    return (
      <p ref={ref} className={className} data-reveal-mask>
        {content}
      </p>
    );
  }
  return (
    <h2 ref={ref} className={className} data-reveal-mask>
      {content}
    </h2>
  );
}
