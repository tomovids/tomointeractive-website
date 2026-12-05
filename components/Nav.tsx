"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/motion";
import Wordmark from "./Wordmark";

const LINKS = [
  { label: "Our Work", href: "#work", id: "work" },
  { label: "Studio", href: "#studio", id: "studio" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Nav() {
  const [floating, setFloating] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  /* Compact the bar once the hero is behind us. */
  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Track which section is in view for the indicator. */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* Spring the mobile panel open, staggering its items. */
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const items = panel.querySelectorAll("[data-nav-item]");

    if (prefersReducedMotion()) {
      gsap.set(panel, { height: open ? "auto" : 0, opacity: open ? 1 : 0 });
      gsap.set(items, { opacity: open ? 1 : 0, y: 0 });
      return;
    }

    if (open) {
      gsap.set(panel, { display: "block" });
      gsap.fromTo(panel, { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.45, ease: "power3.out" });
      gsap.fromTo(items, { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, delay: 0.08, ease: "back.out(1.6)" });
    } else {
      gsap.to(panel, {
        height: 0, opacity: 0, duration: 0.3, ease: "power2.in",
        onComplete: () => gsap.set(panel, { display: "none" }),
      });
    }
  }, [open]);

  /* Close on Escape. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-[100] px-4 pt-4 sm:px-6"
    >
      <nav
        aria-label="Main"
        className={[
          "mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          floating
            ? "nav-glass max-w-[760px] rounded-pill border border-midnight/10 bg-ivory/75 px-4 py-2.5 shadow-lift backdrop-blur-xl sm:px-5"
            : "max-w-[1280px] rounded-pill border border-transparent bg-transparent px-2 py-3 sm:px-4",
        ].join(" ")}
      >
        <a href="#top" className="shrink-0" aria-label="Tomo Interactive — home">
          <Wordmark className={floating ? "h-[18px]" : "h-[20px]"} />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={l.href}
              className="relative rounded-pill px-4 py-2 text-[14px] font-medium text-midnight/75 transition-colors hover:text-midnight"
            >
              {l.label}
              <span
                className={[
                  "absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-evergreen transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  active === l.id ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                ].join(" ")}
                style={{ transformOrigin: "left" }}
              />
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 rounded-pill bg-midnight px-5 py-2.5 text-[14px] font-semibold text-ivory transition-colors hover:bg-evergreen"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-midnight/15 md:hidden"
        >
          <span className="relative block h-[10px] w-[18px]">
            <span className={`absolute left-0 block h-[2px] w-full rounded bg-midnight transition-all duration-300 ${open ? "top-[4px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 block h-[2px] w-full rounded bg-midnight transition-all duration-300 ${open ? "top-[4px] -rotate-45" : "top-[8px]"}`} />
          </span>
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        id="mobile-nav"
        ref={panelRef}
        style={{ display: "none", height: 0, opacity: 0 }}
        className="nav-glass mx-auto mt-2 max-w-[760px] overflow-hidden rounded-[28px] border border-midnight/10 bg-ivory/95 md:hidden"
      >
        <div className="flex flex-col p-3">
          {LINKS.map((l) => (
            <a
              key={l.id}
              data-nav-item
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-[18px] px-4 py-3.5 text-[17px] font-semibold text-midnight transition-colors hover:bg-sage/50"
            >
              {l.label}
            </a>
          ))}
          <a
            data-nav-item
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-[18px] bg-midnight px-4 py-3.5 text-center text-[16px] font-semibold text-ivory"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
