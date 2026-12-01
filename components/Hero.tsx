import Starburst from "./Starburst";
import MagneticButton from "./ui/MagneticButton";
import Label from "./ui/Label";

/**
 * The hero is a server component with a pure-CSS intro.
 *
 * It used to hide itself (opacity-0 / translateY) and wait for GSAP to reveal
 * it after hydration, which meant a blank first paint until the JavaScript
 * bundle had downloaded and run — badly felt on a phone. Everything here now
 * paints immediately and animates with CSS keyframes; JavaScript only enhances
 * the starburst and the magnetic buttons.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="ambient-blur pointer-events-none absolute -right-[16%] -top-[26%] h-[760px] w-[760px] rounded-full bg-sage/35 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1280px]">
        <div className="hero-soft hero-soft-1 mb-8 inline-flex items-center gap-2.5 rounded-pill border border-evergreen/20 bg-ivory/60 px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-pear ring-2 ring-evergreen/30" />
          <Label className="text-evergreen">Independent app studio — Manchester</Label>
        </div>

        {/* The headline takes the full column: at 130px it needs the width,
            and the oversized measure is the point of the composition. */}
        <h1 className="font-display text-[clamp(2.9rem,9.4vw,8.1rem)] font-extrabold leading-[0.94] tracking-[-0.045em] text-midnight">
          <span className="mask-line hero-line">
            <span>Good ideas.</span>
          </span>
          <span className="mask-line hero-line">
            <span className="text-evergreen">Better apps.</span>
          </span>
        </h1>

        <div className="mt-12 grid items-center gap-12 lg:mt-4 lg:grid-cols-[1fr_auto] lg:gap-10">
          <div className="lg:pb-8">
            <p className="hero-soft hero-soft-2 max-w-[46ch] text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.55] text-midnight/70">
              We&rsquo;re an independent digital product studio building
              thoughtful apps that make everyday life a little better.
            </p>

            <div className="hero-soft hero-soft-3 mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton href="#apps" tone="dark">
                Explore our apps
              </MagneticButton>
              <MagneticButton href="#studio" tone="outline" withArrow={false}>
                About the studio
              </MagneticButton>
            </div>
          </div>

          <div className="hero-art relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:mx-0 lg:-mt-28 lg:max-w-[400px]">
            <Starburst className="aspect-square w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
