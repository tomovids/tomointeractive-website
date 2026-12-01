/* ============================================================
   Featured applications.

   This is the only file you need to touch to add an app to the
   portfolio — the showcase components read entirely from here.

   Anything set to `null` renders as a visible placeholder on the
   site, so missing assets and links are obvious rather than silently
   broken. Fill them in as they become available.
   ============================================================ */

export type Platform = "iOS" | "Android" | "Web";

export type AppLayout = "media-right" | "media-left";

export interface FeaturedApp {
  slug: string;
  name: string;
  /** Short category label shown in the mono chip row. */
  category: string;
  platforms: Platform[];
  /** Big editorial headline for the showcase. */
  headline: string;
  description: string;
  /** Alternates the composition so showcases don't all look alike. */
  layout: AppLayout;
  /** Per-app colour treatment. Values are CSS colours. */
  theme: {
    surface: string;
    ink: string;
    accent: string;
    chip: string;
  };
  /** Path under /public, or null for a placeholder wordmark. */
  logo: string | null;
  /** Device screenshots, front-to-back. Replace with real captures. */
  screens: string[];
  /** External links. null hides/disables the button. */
  links: {
    appStore: string | null;
    googlePlay: string | null;
    website: string | null;
  };
}

export const FEATURED_APPS: FeaturedApp[] = [
  {
    slug: "measy",
    name: "Measy",
    category: "Food & Drink",
    platforms: ["iOS", "Android"],
    headline: "Less planning.\nMore living.",
    description:
      "Measy turns the weekly shop into something you barely think about. Plan meals, build the grocery list automatically, and walk into the shop knowing exactly what you need.",
    layout: "media-right",
    theme: {
      surface: "#C4D9B9",
      ink: "#10291F",
      accent: "#245C43",
      chip: "rgba(16,41,31,0.08)",
    },
    // TODO: replace with the real Measy mark (SVG preferred).
    logo: null,
    // TODO: replace these three with real Measy screenshots (1170x2532 @3x).
    screens: [
      "/assets/placeholders/measy-screen-1.svg",
      "/assets/placeholders/measy-screen-2.svg",
      "/assets/placeholders/measy-screen-3.svg",
    ],
    links: {
      // TODO: paste the real store URLs once the listings are live.
      appStore: null,
      googlePlay: null,
      website: null,
    },
  },
];
