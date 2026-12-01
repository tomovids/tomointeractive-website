import type { CSSProperties } from "react";

/** Small uppercase technical label - the mono voice of the brand. */
export default function Label({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      style={style}
      className={`font-mono text-[11px] uppercase tracking-[0.16em] ${className}`}
    >
      {children}
    </span>
  );
}
