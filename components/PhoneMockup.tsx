import Image from "next/image";

interface Props {
  src: string;
  alt: string;
  className?: string;
  /** Relative parallax speed for the showcase's scroll choreography. */
  depth?: number;
  priority?: boolean;
}

/**
 * Device frame around an app screenshot. The frame is pure CSS so it stays
 * crisp at any size; only the screen itself is an image.
 */
export default function PhoneMockup({
  src,
  alt,
  className = "",
  depth = 0,
  priority = false,
}: Props) {
  return (
    <div
      data-phone
      data-depth={depth}
      className={`relative will-change-transform ${className}`}
    >
      <div className="relative overflow-hidden rounded-[2.6rem] bg-midnight p-[0.42rem] shadow-float ring-1 ring-white/10">
        <div className="relative overflow-hidden rounded-[2.2rem] bg-ivory">
          <Image
            src={src}
            alt={alt}
            width={390}
            height={844}
            priority={priority}
            className="block h-auto w-full select-none"
            draggable={false}
          />
          {/* Dynamic island */}
          <div className="absolute left-1/2 top-[0.6rem] h-[1.1rem] w-[5.2rem] -translate-x-1/2 rounded-full bg-midnight" />
        </div>
        {/* Edge highlight, for a little realism */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2.6rem] ring-1 ring-inset ring-white/15"
        />
      </div>
    </div>
  );
}
