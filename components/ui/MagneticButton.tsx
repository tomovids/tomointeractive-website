"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/motion";
import ArrowIcon from "./ArrowIcon";

interface Props {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  /** Visual treatment. */
  tone?: "dark" | "pear" | "outline";
  withArrow?: boolean;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

const TONES: Record<NonNullable<Props["tone"]>, string> = {
  dark: "bg-midnight text-ivory hover:bg-evergreen",
  pear: "bg-pear text-midnight hover:bg-[#c9ee6b]",
  outline:
    "border border-midnight/25 text-midnight hover:border-midnight hover:bg-midnight hover:text-ivory",
};

/**
 * Button that drifts slightly toward the cursor on fine-pointer devices and
 * springs on press. Movement is capped well inside the hit area so it never
 * runs away from the click.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  tone = "dark",
  withArrow = true,
  className = "",
  external = false,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const STRENGTH = 0.28;
    const MAX = 10; // px — keeps the control under the cursor

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(gsap.utils.clamp(-MAX, MAX, dx * STRENGTH));
      yTo(gsap.utils.clamp(-MAX, MAX, dy * STRENGTH));
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
      gsap.to(el, { scale: 1, duration: 0.35, ease: "back.out(2)" });
    };
    const onDown = () => gsap.to(el, { scale: 0.95, duration: 0.14 });
    const onUp = () => gsap.to(el, { scale: 1, duration: 0.45, ease: "back.out(2.6)" });

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("mousedown", onDown);
    el.addEventListener("mouseup", onUp);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("mousedown", onDown);
      el.removeEventListener("mouseup", onUp);
      gsap.killTweensOf(el);
    };
  }, []);

  const classes = `group relative inline-flex items-center gap-2.5 rounded-pill px-7 py-3.5 font-semibold text-[15px] transition-colors duration-300 will-change-transform ${TONES[tone]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowIcon className="h-[18px] w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        aria-label={ariaLabel}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button ref={ref} type="button" onClick={onClick} aria-label={ariaLabel} className={classes}>
      {inner}
    </button>
  );
}
