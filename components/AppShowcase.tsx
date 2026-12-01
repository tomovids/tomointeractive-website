"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { FeaturedApp } from "@/lib/apps";
import ShowcaseShot from "./ShowcaseShot";
import MaskedHeading from "./ui/MaskedHeading";
import Reveal from "./ui/Reveal";
import Label from "./ui/Label";
import ArrowIcon from "./ui/ArrowIcon";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

function AppStoreBadge({ href, accent }: { href: string; accent: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Measy on the App Store"
      className="group inline-flex items-center gap-3 rounded-[14px] px-5 py-3 text-ivory transition-transform duration-300 hover:-translate-y-0.5"
      style={{ background: accent }}
    >
      <svg viewBox="0 0 384 512" aria-hidden="true" className="h-6 w-6 fill-current">
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
      <span className="flex flex-col leading-none">
        <small className="text-[10px] font-medium opacity-80">Download on the</small>
        <span className="mt-0.5 text-[17px] font-semibold tracking-[-0.01em]">App Store</span>
      </span>
    </a>
  );
}

export default function AppShowcase({ app }: { app: FeaturedApp }) {
  const root = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const media = mediaRef.current;
    if (!el || !media) return;
    if (prefersReducedMotion()) return;

    let detachPointer: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const shots = gsap.utils.toArray<HTMLElement>("[data-phone]", media);

      shots.forEach((shot, i) => {
        const spread = i - (shots.length - 1) / 2;

        // Shots fan apart as the showcase arrives.
        gsap.fromTo(
          shot,
          { y: 64, opacity: 0, rotateZ: 0, x: 0 },
          {
            y: 0,
            opacity: 1,
            x: spread * 8,
            rotateZ: spread * 3.4,
            duration: 1.1,
            ease: "power3.out",
            delay: i * 0.1,
            scrollTrigger: { trigger: media, start: "top 82%", once: true },
          }
        );

        // Different scroll speeds give the stack real depth.
        const depth = Number(shot.dataset.depth ?? 0);
        if (depth) {
          gsap.to(shot, {
            yPercent: -depth * 5,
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

    if (window.matchMedia("(pointer: fine)").matches) {
      const rxTo = gsap.quickTo(media, "rotationX", { duration: 0.8, ease: "power3.out" });
      const ryTo = gsap.quickTo(media, "rotationY", { duration: 0.8, ease: "power3.out" });
      const onMove = (e: MouseEvent) => {
        const r = media.getBoundingClientRect();
        const px = (e.clientX - (r.left + r.width / 2)) / r.width;
        const py = (e.clientY - (r.top + r.height / 2)) / r.height;
        ryTo(gsap.utils.clamp(-7, 7, px * 12));
        rxTo(gsap.utils.clamp(-7, 7, -py * 12));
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
    <div ref={mediaRef} className="relative [perspective:1500px] [transform-style:preserve-3d]">
      <div className="relative mx-auto flex max-w-[600px] items-center justify-center gap-2.5 sm:gap-4">
        <ShowcaseShot {...app.shots[0]} depth={1} className="w-[31%] translate-y-6" />
        <ShowcaseShot {...app.shots[1]} depth={2.4} className="z-10 w-[38%]" priority />
        <ShowcaseShot {...app.shots[2]} depth={1.5} className="w-[31%] translate-y-9" />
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

      <Reveal className="mb-7">
        <div className="flex items-center gap-4">
          {app.icon ? (
            <Image
              src={app.icon}
              alt=""
              width={64}
              height={64}
              className="h-14 w-14 rounded-[14px] shadow-lift ring-1 ring-midnight/10"
            />
          ) : (
            <span
              className="grid h-14 w-14 place-items-center rounded-[14px] font-display text-[24px] font-extrabold"
              style={{ background: app.theme.accent, color: "#F5F7F0" }}
            >
              {app.name.charAt(0)}
            </span>
          )}
          <div>
            <div className="font-display text-[1.3rem] font-bold tracking-[-0.02em]" style={{ color: app.theme.ink }}>
              {app.storeName}
            </div>
            <div className="mt-1 text-[0.9rem]" style={{ color: app.theme.ink, opacity: 0.65 }}>
              {app.meta}
            </div>
          </div>
        </div>
      </Reveal>

      <MaskedHeading
        lines={app.headline.split("\n")}
        as="h3"
        className="font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em]"
      />

      <Reveal className="mt-6">
        <p className="max-w-[48ch] text-[1.02rem] leading-[1.6]" style={{ color: app.theme.ink, opacity: 0.78 }}>
          {app.description}
        </p>
      </Reveal>

      <Reveal className="mt-9">
        <dl className="border-t" style={{ borderColor: "rgba(16,41,31,0.16)" }}>
          {app.features.map((f) => (
            <div
              key={f.title}
              className="grid gap-1.5 border-b py-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-8"
              style={{ borderColor: "rgba(16,41,31,0.1)" }}
            >
              <dt className="font-display text-[1.05rem] font-bold tracking-[-0.015em]" style={{ color: app.theme.ink }}>
                {f.title}
              </dt>
              <dd className="text-[0.96rem] leading-[1.6]" style={{ color: app.theme.ink, opacity: 0.72 }}>
                {f.body}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="mt-9 flex flex-wrap items-center gap-4">
        {app.links.appStore && <AppStoreBadge href={app.links.appStore} accent={app.theme.accent} />}

        {app.links.googlePlay && (
          <a
            href={app.links.googlePlay}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-pill px-5 py-3 text-[14px] font-semibold text-ivory transition-transform duration-300 hover:-translate-y-0.5"
            style={{ background: app.theme.accent }}
          >
            Google Play
            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        )}

        {app.links.website && (
          <a
            href={app.links.website}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-b pb-1 text-[15px] font-semibold transition-opacity hover:opacity-70"
            style={{ color: app.theme.ink, borderColor: app.theme.accent }}
          >
            {app.links.website.replace(/^https?:\/\//, "")}
            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        )}
      </Reveal>

      {app.note && (
        <Reveal className="mt-7">
          <p className="max-w-[52ch] text-[0.9rem] leading-[1.6]" style={{ color: app.theme.ink, opacity: 0.6 }}>
            {app.note}
          </p>
        </Reveal>
      )}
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
        style={{ background: app.theme.accent, opacity: 0.2 }}
      />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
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
