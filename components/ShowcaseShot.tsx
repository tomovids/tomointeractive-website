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
 * A single store marketing shot.
 *
 * These images already contain a rendered device frame, status bar and
 * background, so they're presented as flat rounded cards. Wrapping them in
 * another CSS phone frame would produce a phone inside a phone.
 */
export default function ShowcaseShot({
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
      className={`relative overflow-hidden rounded-[1.6rem] shadow-float ring-1 ring-midnight/10 will-change-transform ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={693}
        height={1500}
        priority={priority}
        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
        className="block h-auto w-full select-none"
        draggable={false}
      />
    </div>
  );
}
