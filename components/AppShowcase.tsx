"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { FeaturedApp } from "@/lib/apps";
import PhoneMockup from "./PhoneMockup";
import MaskedHeading from "./ui/MaskedHeading";
import Reveal from "./ui/Reveal";
import Label from "./ui/Label";
import ArrowIcon from "./ui/ArrowIcon";
import { prefersReducedMotion } from "@/lib/motion";

/** Store link. Renders a clearly-marked placeholder when the href is null. */
function StoreLink({
  href,
  children,
  tone,
}: {
  href: string | null;
  children: React.ReactNode;
  tone: { ink: string; accent: string };
}) {
  if (!href) {
    return (
      <span
        title="Link not provided yet - set it in lib/apps.ts"
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-pill border border-dashed px-5 py-3 text-[14px] font-medium opacity-60"
        style={{ borderColor: tone.accent, color: tone.ink }}
      >
        {children}
        <Label className="opacity-70">soon</Label>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-pill px-5 py-3 text-[14px] font-semibold text-ivory transition-transform duration-300 hover:-translate-y-0.5"
      style={{ background: tone.accent }}
    >
      {children}
      <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

export default function AppShowcase({ app }: { app: FeaturedApp }) {
  const root = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const media = mediaRef.current;
    if (!el || !media) return;
    if (prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    let detachPointer: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const phones = gsap.utils.toArray<HTMLElement>("[data-phone]", media);

      phones.forEach((phone, i) => {
        const spread = i - (phones.length - 1) / 2;

        // Devices fan apart as the showcase arrives.
        gsap.fromTo(
          phone,
          { y: 70, opacity: 0, rotateZ: 0, x: 0 },
          {
            y: 0,
            opacity: 1,
            x: spread * 10,
            rotateZ: spread * 4,
            duration: 1.1,
            ease: "power3.out",
            delay: i * 0.1,
            scrollTrigger: { trigger: media, start: "top 82%", once: true },
          }
        );

        // Different scroll speeds give the stack real depth.
        const depth = Number(phone.dataset.depth ?? 0);
        if (depth) {
          gsap.to(phone, {
            yPercent: -depth * 6,
            ease: "none",
            scrollTrigger: {
              trigger: media,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }
      });
    }, el);

    // Cursor-responsive tilt on desktop, outside the context so the
    // listeners are torn down explicitly.
    if (window.matchMedia("(pointer: fine)").matches) {
      const rxTo = gsap.quickTo(media, "rotationX", { duration: 0.8, ease: "power3.out" });
      const ryTo = gsap.quickTo(media, "rotationY", { duration: 0.8, ease: "power3.out" });
      const onMove = (e: MouseEvent) => {
        const r = media.getBoundingClientRect();
        const px = (e.clientX - (r.left + r.width / 2)) / r.width;
        const py = (e.clientY - (r.top + r.height / 2)) / r.height;
        ryTo(gsap.utils.clamp(-8, 8, px * 14));
        rxTo(gsap.utils.clamp(-8, 8, -py * 14));
      };
      const onLeave = () => {
        rxTo(0);
        ryTo(0);
      };
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      detachPointer = () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    }

    return () => {
      detachPointer?.();
      ctx.revert();
    };
  }, []);

  const mediaFirst = app.layout === "media-left";

  const media = (
    <div ref={mediaRef} className="relative [perspective:1400px] [transform-style:preserve-3d]">
      <div className="relative mx-auto flex max-w-[560px] items-end justify-center gap-3 sm:gap-5">
        <PhoneMockup
          src={app.screens[0]}
          alt={`${app.name} placeholder screen 1`}
          depth={1}
          className="w-[32%] translate-y-6"
        />
        <PhoneMockup
          src={app.screens[1]}
          alt={`${app.name} placeholder screen 2`}
          depth={2.6}
          className="z-10 w-[40%]"
          priority
        />
        <PhoneMockup
          src={app.screens[2]}
          alt={`${app.name} placeholder screen 3`}
          depth={1.6}
          className="w-[32%] translate-y-10"
        />
      </div>
    </div>
  );

  const copy = (
    <div>
      <Reveal className="mb-7 flex flex-wrap items-center gap-2">
        <span className="rounded-pill px-3.5 py-1.5" style={{ background: app.theme.chip }}>
          <Label style={{ color: app.theme.ink }}>{app.category}</Label>
        </span>
        {app.platforms.map((p) => (
          <span key={p} className="rounded-pill px-3.5 py-1.5" style={{ background: app.theme.chip }}>
            <Label style={{ color: app.theme.ink }}>{p}</Label>
          </span>
        ))}
      </Reveal>

      <Reveal className="mb-6">
        {app.logo ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={app.logo} alt={`${app.name} logo`} className="h-11 w-auto" />
        ) : (
          <div className="inline-flex items-center gap-3">
            <span
              className="grid h-12 w-12 place-items-center rounded-[16px] font-display text-[22px] font-extrabold"
              style={{ background: app.theme.accent, color: "#F5F7F0" }}
            >
              {app.name.charAt(0)}
            </span>
            <span className="font-display text-[26px] font-bold" style={{ color: app.theme.ink }}>
              {app.name}
            </span>
          </div>
        )}
      </Reveal>

      <MaskedHeading
        lines={app.headline.split("\n")}
        as="h3"
        className="font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em]"
      />

      <Reveal className="mt-6">
        <p className="max-w-[46ch] text-[1.02rem] leading-[1.6]" style={{ color: app.theme.ink, opacity: 0.75 }}>
          {app.description}
        </p>
      </Reveal>

      <Reveal className="mt-9 flex flex-wrap items-center gap-3" stagger>
        <StoreLink href={app.links.appStore} tone={app.theme}>
          App Store
        </StoreLink>
        <StoreLink href={app.links.googlePlay} tone={app.theme}>
          Google Play
        </StoreLink>
        {app.links.website ? (
          <a
            href={app.links.website}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-b pb-1 text-[14px] font-semibold transition-opacity hover:opacity-70"
            style={{ color: app.theme.ink, borderColor: app.theme.accent }}
          >
            Visit website
            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        ) : (
          <span
            className="border-b border-dashed pb-1 text-[14px] font-medium opacity-60"
            style={{ color: app.theme.ink, borderColor: app.theme.accent }}
            title="Link not provided yet - set it in lib/apps.ts"
          >
            Website soon
          </span>
        )}
      </Reveal>
    </div>
  );

  return (
    <article
      ref={root}
      className="group/card relative overflow-hidden rounded-[2.5rem] px-6 py-14 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 sm:rounded-[3rem] sm:px-12 sm:py-20 lg:px-16"
      style={{ background: app.theme.surface }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full blur-[90px] transition-transform duration-700 group-hover/card:translate-x-6 group-hover/card:translate-y-4"
        style={{ background: app.theme.accent, opacity: 0.22 }}
      />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {mediaFirst ? (
          <>
            <div className="order-1">{media}</div>
            <div className="order-2">{copy}</div>
          </>
        ) : (
          <>
            <div className="order-2 lg:order-1">{copy}</div>
            <div className="order-1 lg:order-2">{media}</div>
          </>
        )}
      </div>
    </article>
  );
}
