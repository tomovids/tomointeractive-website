"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import MaskedHeading from "./ui/MaskedHeading";
import Reveal from "./ui/Reveal";
import Label from "./ui/Label";
import MagneticButton from "./ui/MagneticButton";
import ArrowIcon from "./ui/ArrowIcon";
import {
  CONTACT_ROUTES,
  PRIMARY_EMAIL,
  SUPPORT_LINKS,
  resolveEmail,
} from "@/lib/contact";
import { prefersReducedMotion, isCoarsePointer, whileVisible } from "@/lib/motion";

type CopyState = "idle" | "copied" | "failed";

/**
 * Copies text, falling back to the legacy selection method when the async
 * Clipboard API is unavailable or its permission is denied (which happens in
 * embedded webviews and some locked-down browsers). Returns whether it worked
 * so the UI can always say something truthful.
 */
async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permission denied or blocked — try the fallback below.
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:-9999px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export default function Contact() {
  const [copy, setCopy] = useState<CopyState>("idle");
  const shapesRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Slow ambient drift behind the headline.
     These are very large, heavily blurred surfaces. Animating them forces the
     compositor to re-rasterise a big blur every frame, which is expensive on
     phone GPUs — so they stay static on touch devices and are parked whenever
     the section is off screen. */
  useEffect(() => {
    const el = shapesRef.current;
    if (!el || prefersReducedMotion() || isCoarsePointer()) return;

    const tweens: gsap.core.Tween[] = [];
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-blob]").forEach((blob, i) => {
        tweens.push(
          gsap.to(blob, {
            x: "random(-70, 70)",
            y: "random(-50, 50)",
            scale: "random(0.9, 1.15)",
            duration: 14 + i * 3,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: i * 1.2,
          })
        );
      });
    }, el);

    const stopWatching = whileVisible(
      el,
      () => tweens.forEach((t) => t.resume()),
      () => tweens.forEach((t) => t.pause())
    );

    return () => {
      stopWatching();
      ctx.revert();
    };
  }, []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  async function handleCopy() {
    const ok = await writeToClipboard(PRIMARY_EMAIL);
    setCopy(ok ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopy("idle"), 3000);
  }

  const copyLabel =
    copy === "copied" ? "Copied" : copy === "failed" ? "Press Ctrl+C" : "Copy address";

  return (
    <section
      id="contact"
      className="on-dark relative overflow-hidden bg-midnight px-5 py-24 text-ivory sm:px-8 sm:py-32 lg:py-40"
    >
      <div ref={shapesRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div data-blob className="ambient-blur absolute -left-32 top-10 h-[460px] w-[460px] rounded-full bg-evergreen opacity-45 blur-[110px]" />
        <div data-blob className="ambient-blur absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-eucalyptus opacity-25 blur-[120px]" />
        <div data-blob className="ambient-blur absolute left-1/2 top-1/3 h-[260px] w-[260px] rounded-full bg-pear opacity-10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1280px]">
        <Reveal className="mb-7">
          <Label className="text-pear">Contact</Label>
        </Reveal>

        <MaskedHeading
          lines={["Something good", "starts here."]}
          as="h2"
          className="font-display text-[clamp(2.7rem,8vw,6.6rem)] font-extrabold leading-[0.95] tracking-[-0.045em]"
        />

        <Reveal className="mt-10 max-w-[48ch]">
          <p className="text-[1.08rem] leading-[1.6] text-ivory/70">
            Tell us what you&rsquo;re building, or just send a question. We read
            every message and reply to all of them.
          </p>
        </Reveal>

        <Reveal className="mt-12 flex flex-wrap items-center gap-3">
          <MagneticButton href={`mailto:${PRIMARY_EMAIL}`} tone="pear">
            {PRIMARY_EMAIL}
          </MagneticButton>

          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy email address"
            className={`inline-flex items-center gap-2 rounded-pill border px-6 py-3.5 text-[15px] font-medium transition-colors duration-300 ${
              copy === "copied"
                ? "border-pear/70 text-pear"
                : copy === "failed"
                  ? "border-ivory/50 text-ivory"
                  : "border-ivory/25 hover:border-ivory/60"
            }`}
          >
            {/* Decorative: the live region below is what gets announced. */}
            <span aria-hidden="true">{copyLabel}</span>
            <span
              aria-hidden="true"
              className={`grid transition-all duration-300 ${
                copy === "copied" ? "w-4 scale-100 opacity-100" : "w-0 scale-50 opacity-0"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12.5 5 5L19 7" />
              </svg>
            </span>
          </button>

          <span role="status" aria-live="polite" className="sr-only">
            {copy === "copied"
              ? "Email address copied to clipboard"
              : copy === "failed"
                ? "Could not copy automatically. The address is contact@tomointeractive.com"
                : ""}
          </span>
        </Reveal>

        <div className="mt-20 grid gap-4 sm:gap-5 md:grid-cols-3">
          {CONTACT_ROUTES.map((route) => {
            const email = resolveEmail(route);
            return (
              <Reveal key={route.key}>
                <a
                  href={`mailto:${email}`}
                  className="group flex h-full flex-col justify-between rounded-[1.75rem] border border-ivory/12 bg-ivory/[0.04] p-7 transition-colors duration-300 hover:border-pear/50 hover:bg-ivory/[0.07]"
                >
                  <div>
                    <h3 className="font-display text-[1.25rem] font-bold tracking-[-0.02em]">
                      {route.label}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-[1.55] text-ivory/60">
                      {route.blurb}
                    </p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 text-[0.88rem] text-pear">
                    <span className="break-all">{email}</span>
                    <ArrowIcon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ivory/12 pt-8">
          <Label className="text-ivory/60">Product support</Label>
          {SUPPORT_LINKS.map((s) =>
            s.href ? (
              <a
                key={s.app}
                href={s.href}
                className="group inline-flex items-center gap-2 border-b border-ivory/30 pb-0.5 text-[0.95rem] transition-colors hover:border-pear hover:text-pear"
              >
                {s.app}
                <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            ) : (
              <span
                key={s.app}
                title="Link not provided yet - set it in lib/contact.ts"
                className="inline-flex items-center gap-2 border-b border-dashed border-ivory/25 pb-0.5 text-[0.95rem] text-ivory/60"
              >
                {s.app}
                <Label className="opacity-70">soon</Label>
              </span>
            )
          )}
        </Reveal>
      </div>
    </section>
  );
}
