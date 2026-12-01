import Wordmark from "./Wordmark";
import Label from "./ui/Label";
import { PRIMARY_EMAIL } from "@/lib/contact";

/* Legal pages don't exist yet. Listing them as dead links would 404, so they
   render as marked placeholders until real routes are added. */
const LEGAL: { label: string; href: string | null }[] = [
  { label: "Privacy policy", href: null },
  { label: "Terms of use", href: null },
];

const STUDIO_LINKS = [
  { label: "Our Apps", href: "#apps" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="on-dark bg-midnight px-5 pb-10 pt-4 text-ivory sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-12 border-t border-ivory/12 pt-14 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div>
            <Wordmark tone="light" className="h-[22px]" />
            <p className="mt-5 max-w-[32ch] text-[0.95rem] leading-[1.6] text-ivory/60">
              An independent digital product studio building thoughtful apps for
              everyday life.
            </p>
          </div>

          <nav aria-label="Footer">
            <Label className="text-ivory/60">Studio</Label>
            <ul className="mt-5 space-y-3">
              {STUDIO_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[0.95rem] text-ivory/75 transition-colors hover:text-pear"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${PRIMARY_EMAIL}`}
                  className="text-[0.95rem] text-ivory/75 transition-colors hover:text-pear"
                >
                  {PRIMARY_EMAIL}
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <Label className="text-ivory/60">Apps</Label>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="#apps"
                  className="text-[0.95rem] text-ivory/75 transition-colors hover:text-pear"
                >
                  Measy
                </a>
              </li>
            </ul>

            <div className="mt-8">
              <Label className="text-ivory/60">Legal</Label>
              <ul className="mt-5 space-y-3">
                {LEGAL.map((l) => (
                  <li key={l.label}>
                    {l.href ? (
                      <a
                        href={l.href}
                        className="text-[0.95rem] text-ivory/75 transition-colors hover:text-pear"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <span
                        title="Page not created yet"
                        className="text-[0.95rem] text-ivory/55"
                      >
                        {l.label}
                        <Label className="ml-2 opacity-70">soon</Label>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Statutory trading disclosure — required for a UK limited company. */}
        <div className="mt-16 space-y-2.5 border-t border-ivory/12 pt-7 text-[0.8rem] leading-[1.6] text-ivory/60">
          <p className="max-w-[80ch]">
            Tomo Interactive Ltd is a private limited company registered in
            England &amp; Wales, company number{" "}
            <a
              href="https://find-and-update.company-information.service.gov.uk/company/17045564"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-ivory/25 transition-colors hover:border-pear hover:text-pear"
            >
              17045564
            </a>
            . Registered office: 1 Richmond Road, Lytham St. Annes, England,
            FY8 1PE.
          </p>
          <p>&copy; {new Date().getFullYear()} Tomo Interactive Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
