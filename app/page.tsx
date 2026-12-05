import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import AppShowcase from "@/components/AppShowcase";
import Studio from "@/components/Studio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MaskedHeading from "@/components/ui/MaskedHeading";
import Reveal from "@/components/ui/Reveal";
import Label from "@/components/ui/Label";
import { FEATURED_APPS } from "@/lib/apps";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />

        <section id="work" className="px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-8 sm:mb-16">
              <div className="max-w-[680px]">
                <Reveal className="mb-6">
                  <Label className="text-evergreen">Our work</Label>
                </Reveal>
                <MaskedHeading
                  lines={["Things we've put", "into the world."]}
                  as="h2"
                  className="font-display text-[clamp(2.2rem,5vw,4.1rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-midnight"
                />
              </div>
              <Reveal className="max-w-[34ch]">
                <p className="text-[1rem] leading-[1.6] text-midnight/70">
                  Apps, games and software designed, built and shipped in-house
                  &mdash; then looked after long after launch.
                </p>
              </Reveal>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {FEATURED_APPS.map((app) => (
                <AppShowcase key={app.slug} app={app} />
              ))}

              {/* Honest empty slot: the portfolio is modular, and we don't
                  invent products to fill it. */}
              <Reveal>
                <article className="rounded-[2.5rem] border border-dashed border-evergreen/35 px-6 py-16 text-center sm:rounded-[3rem] sm:px-12 sm:py-20">
                  <Label className="text-evergreen">Next up</Label>
                  <h3 className="mx-auto mt-5 max-w-[20ch] font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-bold leading-[1.1] tracking-[-0.03em] text-midnight">
                    There&rsquo;s another one in the workshop.
                  </h3>
                  <p className="mx-auto mt-4 max-w-[42ch] text-[1rem] leading-[1.6] text-midnight/70">
                    We&rsquo;ll show it here when it&rsquo;s ready to be used
                    rather than just announced.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <Studio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
