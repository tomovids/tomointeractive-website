"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion, isCoarsePointer, whileVisible } from "@/lib/motion";

const POINTS = 16; // 8 petals — alternating outer/inner radii
const SIZE = 520;
const C = SIZE / 2;

/** Shape keyframes: per-point radii, as a fraction of half the viewBox. */
function radiiFor(variant: 0 | 1): number[] {
  const out: number[] = [];
  for (let i = 0; i < POINTS; i++) {
    const isOuter = i % 2 === 0;
    if (variant === 0) {
      out.push(isOuter ? 0.98 : 0.70);
    } else {
      // Slightly rounder, and undulating so the morph reads as organic
      // rather than a uniform breathe.
      const wobble = Math.sin(i * 1.7) * 0.05;
      out.push((isOuter ? 0.88 : 0.79) + wobble);
    }
  }
  return out;
}

const A = radiiFor(0);
const B = radiiFor(1);

/**
 * Builds a smooth closed path through the points using a Catmull-Rom spline
 * converted to cubic Béziers — gives the soft, inflated petal edges rather
 * than the hard spikes a polygon would produce.
 */
function buildPath(radii: number[], spin: number): string {
  const pts = radii.map((r, i) => {
    const a = (i / POINTS) * Math.PI * 2 + spin;
    return [C + Math.cos(a) * r * C, C + Math.sin(a) * r * C] as const;
  });

  const at = (i: number) => pts[(i + pts.length) % pts.length];
  let d = `M ${at(0)[0].toFixed(2)} ${at(0)[1].toFixed(2)}`;

  for (let i = 0; i < pts.length; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d + " Z";
}

interface Props {
  className?: string;
  /** Hook for an intro timeline to animate this in. */
  id?: string;
}

export default function Starburst({ className = "", id }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const spinRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const wrap = wrapRef.current;
    const spinner = spinRef.current;
    if (!path || !wrap || !spinner) return;

    // Static, pleasant resting shape when motion is reduced.
    if (prefersReducedMotion()) {
      path.setAttribute("d", buildPath(A, 0));
      return;
    }

    const coarse = isCoarsePointer();

    // The morph rewrites a path string on every frame, which is main-thread
    // work a phone feels. Touch devices get the resting shape plus the cheap,
    // GPU-composited rotation instead.
    let morph: gsap.core.Tween | null = null;
    if (coarse) {
      path.setAttribute("d", buildPath(A, 0));
    } else {
      const state = { t: 0 };
      morph = gsap.to(state, {
        t: 1,
        duration: 5.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        onUpdate: () => {
          const r = A.map((a, i) => a + (B[i] - a) * state.t);
          path.setAttribute("d", buildPath(r, state.t * 0.22));
        },
      });
    }

    const spin = gsap.to(spinner, {
      rotation: 360,
      duration: 48,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });

    // Park both loops while the sculpture is off screen.
    const stopWatching = whileVisible(
      wrap,
      () => { morph?.resume(); spin.resume(); },
      () => { morph?.pause(); spin.pause(); }
    );

    // Cursor parallax — the shape leans toward the pointer.
    let cleanupPointer: (() => void) | undefined;
    if (!coarse) {
      const xTo = gsap.quickTo(wrap, "x", { duration: 1.1, ease: "power3.out" });
      const yTo = gsap.quickTo(wrap, "y", { duration: 1.1, ease: "power3.out" });
      const onMove = (e: MouseEvent) => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        xTo(((e.clientX - cx) / cx) * 18);
        yTo(((e.clientY - cy) / cy) * 18);
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      cleanupPointer = () => window.removeEventListener("mousemove", onMove);
    }

    return () => {
      stopWatching();
      morph?.kill();
      spin.kill();
      cleanupPointer?.();
    };
  }, []);

  return (
    <div ref={wrapRef} id={id} className={`will-change-transform ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="tomo-orb" cx="34%" cy="30%" r="78%">
            <stop offset="0%" stopColor="#D6F582" />
            <stop offset="52%" stopColor="#79A88B" />
            <stop offset="100%" stopColor="#245C43" />
          </radialGradient>
          <linearGradient id="tomo-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#245C43" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D6F582" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Soft halo */}
        <circle cx={C} cy={C} r={C * 0.92} fill="#C4D9B9" opacity="0.38" />

        {/* Slow-rotating outline ring, offset from the solid shape */}
        <g ref={spinRef} style={{ transformOrigin: "50% 50%" }}>
          <path
            d={buildPath(B, 0.2)}
            fill="none"
            stroke="url(#tomo-ring)"
            strokeWidth="2"
            opacity="0.85"
          />
        </g>

        {/* The morphing sculpture itself */}
        <path ref={pathRef} d={buildPath(A, 0)} fill="url(#tomo-orb)" />

        {/* Specular highlight for an inflated, tactile feel */}
        <ellipse cx={C * 0.72} cy={C * 0.62} rx={C * 0.26} ry={C * 0.18}
          fill="#F5F7F0" opacity="0.26" transform={`rotate(-24 ${C * 0.72} ${C * 0.62})`} />
      </svg>
    </div>
  );
}
