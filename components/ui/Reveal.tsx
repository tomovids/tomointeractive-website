"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASE, DUR, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  children: React.ReactNode;
  className?: string;
  /** Stagger direct children instead of animating the wrapper as one block. */
  stagger?: boolean;
  delay?: number;
  /** Vertical distance to travel, in px. */
  y?: number;
}

/** Fades content up as it enters the viewport. Runs once. */
export default function Reveal({
  children,
  className = "",
  stagger = false,
  delay = 0,
  y = 28,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = stagger ? Array.from(el.children) : [el];

    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1 });
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(el, { opacity: 1 });
    const anim = gsap.fromTo(
      targets,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: DUR.base,
        ease: EASE.out,
        stagger: stagger ? 0.08 : 0,
        delay,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, [stagger, delay, y]);

  return (
    <div ref={ref} data-reveal className={className}>
      {children}
    </div>
  );
}
