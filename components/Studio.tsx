"use client";

import MaskedHeading from "./ui/MaskedHeading";
import Reveal from "./ui/Reveal";
import Label from "./ui/Label";
import Starburst from "./Starburst";

/**
 * Asymmetrical bento. Spans deliberately vary so no two rows read the same;
 * cards mix typography-led, quote and decorative treatments.
 */
export default function Studio() {
  return (
    <section id="studio" className="relative px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-14 max-w-[52ch] sm:mb-20">
          <Reveal className="mb-6">
            <Label className="text-evergreen">The studio</Label>
          </Reveal>
          <MaskedHeading
            lines={["Independent", "by design."]}
            as="h2"
            className="font-display text-[clamp(2.6rem,6.4vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-midnight"
          />
          <Reveal className="mt-7">
            <p className="text-[1.08rem] leading-[1.6] text-midnight/70">
              We take on a small number of products at a time, which means the
              people you meet are the people building your product.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* Wide typographic lead */}
          <Reveal className="md:col-span-6 lg:col-span-7">
            <article className="flex h-full flex-col justify-between rounded-[2rem] bg-evergreen p-8 text-ivory sm:p-11">
              <Label className="text-pear">01 — Built for real life</Label>
              <div className="mt-16 sm:mt-24">
                <h3 className="font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                  Software should fit the day you&rsquo;re actually having.
                </h3>
                <p className="mt-5 max-w-[42ch] text-[1rem] leading-[1.6] text-ivory/75">
                  We design around real routines, not idealised ones &mdash; the
                  rushed Tuesday, the half-charged phone, the shop that&rsquo;s
                  out of the thing you needed.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Decorative — reuses the brand sculpture */}
          <Reveal className="md:col-span-6 lg:col-span-5">
            <article className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[2rem] bg-sage p-8 sm:p-11">
              <Label className="relative z-10 text-midnight/70">02 — Ideas in motion</Label>
              <Starburst className="pointer-events-none absolute -bottom-20 -right-16 h-[320px] w-[320px] opacity-90" />
              <p className="relative z-10 mt-16 max-w-[26ch] font-display text-[1.45rem] font-bold leading-[1.2] tracking-[-0.02em] text-midnight">
                Prototypes you can hold, long before launch day.
              </p>
            </article>
          </Reveal>

          {/* Founder quote */}
          <Reveal className="md:col-span-6 lg:col-span-5">
            <article className="flex h-full flex-col justify-between rounded-[2rem] bg-midnight p-8 text-ivory sm:p-11">
              <Label className="text-pear">03 — Why we started</Label>
              <blockquote className="mt-14">
                <p className="font-display text-[clamp(1.3rem,2.2vw,1.65rem)] font-semibold leading-[1.3] tracking-[-0.02em]">
                  &ldquo;I kept seeing the same gap &mdash; people with genuinely
                  good ideas, and nobody to build them properly.&rdquo;
                </p>
                <footer className="mt-7 border-t border-ivory/15 pt-5">
                  <div className="font-semibold">Luke Thomson</div>
                  <Label className="text-ivory/55">Founder &amp; CEO</Label>
                </footer>
              </blockquote>
            </article>
          </Reveal>

          {/* Two stacked small cards */}
          <Reveal className="md:col-span-3 lg:col-span-4">
            <article className="flex h-full flex-col justify-between rounded-[2rem] border border-midnight/10 bg-ivory-deep p-8 sm:p-10">
              <Label className="text-evergreen">04 — Beautifully simple</Label>
              <p className="mt-14 font-display text-[1.35rem] font-bold leading-[1.22] tracking-[-0.02em] text-midnight">
                The best feature is usually the one we removed.
              </p>
            </article>
          </Reveal>

          <Reveal className="md:col-span-3 lg:col-span-3">
            <article className="flex h-full flex-col justify-between rounded-[2rem] bg-pear p-8 sm:p-10">
              <Label className="text-midnight/70">05 — Designed around people</Label>
              <p className="mt-14 font-display text-[1.35rem] font-bold leading-[1.22] tracking-[-0.02em] text-midnight">
                Accessible, fast and quiet by default.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
