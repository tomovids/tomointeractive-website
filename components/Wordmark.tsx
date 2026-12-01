/** The Tomo Interactive wordmark: a bubbly mark plus the name. */
export default function Wordmark({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const ink = tone === "light" ? "#F5F7F0" : "#10291F";
  const dot = tone === "light" ? "#D6F582" : "#245C43";

  return (
    <svg viewBox="0 0 196 24" className={className} role="img" aria-label="Tomo Interactive">
      {/* Mark: a soft squircle with a pear-coloured aperture */}
      <rect x="0" y="1" width="22" height="22" rx="8" fill={dot} />
      <circle cx="11" cy="12" r="5.2" fill={tone === "light" ? "#10291F" : "#D6F582"} />
      <text
        x="32"
        y="17.5"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="15.5"
        letterSpacing="-0.4"
        fill={ink}
      >
        Tomo Interactive
      </text>
    </svg>
  );
}
