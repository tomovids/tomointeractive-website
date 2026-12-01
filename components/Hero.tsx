"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Starburst from "./Starburst";
import MagneticButton from "./ui/MagneticButton";
import Label from "./ui/Label";
import { prefersReducedMotion } from "@/lib/motion";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const lines = el.querySelectorAll("[data-hero-line] > span");
    const soft = el.querySelectorAll("[data-hero-soft]");
    const art = el.querySelector("[data-hero-art]");
    const nav = document.querySelector("header");

    if (prefersReducedMotion()) {
      gsap.set(lines, { y: 0 });
      gsap.set(soft, { opacity: 1, y: 0 });
      if (art) gsap.set(art, { scale: 1, opacity: 1 });
      if (nav) gsap.set(nav, { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (nav) {
      tl.fromTo(nav, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.6 }, 0);
    }

    tl.to(lines, { y: 0, duration: 1.05, stagger: 0.1 }, 0.12).fromTo(
      soft,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: "back.out(1.5)" },
      0.5
    );

    if (art) {
      tl.fromTo(
        art,
        { opacity: 0, scale: 0.72, rotate: -14 },
        { opacity: 1, scale: 1, rotate: 0, duration: 1.3, ease: "back.out(1.3)" },
        0.18
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="ambient-blur pointer-events-none absolute -right-[16%] -top-[26%] h-[760px] w-[760px] rounded-full bg-sage/35 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1280px]">
        <div
          data-hero-soft
          className="mb-8 inline-flex items-center gap-2.5 rounded-pill border border-evergreen/20 bg-ivory/60 px-4 py-2 opacity-0"
        >
          <span className="h-2 w-2 rounded-full bg-pear ring-2 ring-evergreen/30" />
          <Label className="text-evergreen">Independent app studio — Manchester</Label>
        </div>

        {/* The headline takes the full column: at 130px it needs the width,
            and the oversized measure is the point of the composition. */}
        <h1
          data-reveal-mask
          className="font-display text-[clamp(2.9rem,9.4vw,8.1rem)] font-extrabold leading-[0.94] tracking-[-0.045em] text-midnight"
        >
          <span className="mask-line" data-hero-line>
            <span>Good ideas.</span>
          </span>
          <span className="mask-line" data-hero-line>
            <span className="text-evergreen">Better apps.</span>
          </span>
        </h1>

        <div className="mt-12 grid items-center gap-12 lg:mt-4 lg:grid-cols-[1fr_auto] lg:gap-10">
          <div className="lg:pb-8">
            <p
              data-hero-soft
              className="max-w-[46ch] text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.55] text-midnight/70 opacity-0"
            >
              We&rsquo;re an independent digital product studio building
              thoughtful apps that make everyday life a little better.
            </p>

            <div data-hero-soft className="mt-9 flex flex-wrap items-center gap-3 opacity-0">
              <MagneticButton href="#apps" tone="dark">
                Explore our apps
              </MagneticButton>
              <MagneticButton href="#studio" tone="outline" withArrow={false}>
                About the studio
              </MagneticButton>
            </div>
          </div>

          <div
            data-hero-art
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:mx-0 lg:-mt-28 lg:max-w-[400px]"
          >
            <Starburst className="aspect-square w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
