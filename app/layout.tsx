import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500"],
});

const SITE = "https://tomointeractive.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Tomo Interactive — Independent app studio",
  description:
    "An independent digital product studio building thoughtful apps that make everyday life a little better.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Tomo Interactive",
    title: "Tomo Interactive — Independent app studio",
    description:
      "An independent digital product studio building thoughtful apps that make everyday life a little better.",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tomo Interactive — Independent app studio",
    description:
      "An independent digital product studio building thoughtful apps that make everyday life a little better.",
    images: ["/assets/og-image.png"],
  },
  // ?v= busts browser icon caches, which are unusually sticky — without it a
  // visitor who saw the old branding keeps the old icon more or less forever.
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/assets/favicon.svg?v=3", type: "image/svg+xml" },
      { url: "/assets/icon-32.png?v=3", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/assets/apple-touch-icon.png?v=3", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest?v=3",
};

export const viewport: Viewport = {
  themeColor: "#F5F7F0",
};

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tomo Interactive LTD",
  alternateName: "Tomo Interactive",
  url: SITE,
  description:
    "Independent digital product studio building mobile apps and consumer software.",
  email: "contact@tomointeractive.com",
  legalName: "TOMO INTERACTIVE LTD",
  founder: { "@type": "Person", name: "Luke Thomson" },
  identifier: {
    "@type": "PropertyValue",
    name: "Companies House registration number",
    value: "17045564",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "1 Richmond Road",
    addressLocality: "Lytham St. Annes",
    postalCode: "FY8 1PE",
    addressCountry: "GB",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${manrope.variable} ${plexMono.variable}`}
    >
      <head>
        {/* Marks that JS is running, so the reveal styles only hide content
            that something will actually un-hide. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');" +
              // If the bundle never runs, reveal everything rather than
              // leaving the page permanently blank below the fold.
              "setTimeout(function(){if(!d.hasAttribute('data-anim-ready'))" +
              "d.classList.remove('js');},4000);",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[200] focus:rounded-full focus:bg-midnight focus:px-6 focus:py-3 focus:text-ivory"
        >
          Skip to content
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
