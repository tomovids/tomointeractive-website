/* ============================================================
   Featured applications.

   This is the only file to touch to add or update a product —
   the showcase components render entirely from here.

   Anything set to `null` renders as a visible placeholder on the
   site rather than breaking, so gaps are obvious.
   ============================================================ */

export type Platform = "iOS" | "Android" | "Web";

export type AppLayout = "media-right" | "media-left";

export interface AppFeature {
  title: string;
  body: string;
}

export interface FeaturedApp {
  slug: string;
  name: string;
  /** Full store name, shown next to the icon. */
  storeName: string;
  category: string;
  platforms: Platform[];
  /** Short meta line under the store name. */
  meta: string;
  /** Big editorial headline. "\n" forces a line break. */
  headline: string;
  description: string;
  /** Three-ish feature rows, rendered as a definition list. */
  features: AppFeature[];
  /** Closing note under the actions. */
  note: string | null;
  /** Alternates composition so showcases don't all look alike. */
  layout: AppLayout;
  theme: {
    surface: string;
    ink: string;
    accent: string;
    chip: string;
  };
  /** Path under /public, or null for a lettermark stand-in. */
  icon: string | null;
  /**
   * Store marketing shots. These already include a device frame and
   * background, so they are rendered as flat cards — do NOT wrap them
   * in an additional phone frame.
   */
  shots: { src: string; alt: string }[];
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
    storeName: "Measy: Meal Planner",
    category: "Food & Drink",
    platforms: ["iOS"],
    meta: "iOS · Food & Drink · Free to download",
    headline: "Dinner,\nsorted.",
    description:
      "Our first consumer app, live on the App Store. Tell it what you like, where you shop and what you want to spend; it plans a week of dinners and writes the shopping list — all within budget.",
    features: [
      {
        title: "A week of dinners from £25",
        body: "481 real recipes with photos, priced against the supermarket you actually use — Aldi to Waitrose, plus EU and US stores — so the plan total is a number you can trust at the till.",
      },
      {
        title: "Planned around your life",
        body: "Allergies, dislikes, cooking days, kitchen kit and household size all shape the week. Swap any dinner in a tap; the list updates itself.",
      },
      {
        title: "Streaks and community",
        body: "Mark tonight cooked to keep a streak going, share your own recipes, and ask other Measy cooks what they'd make.",
      },
    ],
    note: "Designed, built and shipped end to end by the studio. Charted in the UK Food & Drink top 200 on launch day.",
    layout: "media-right",
    theme: {
      surface: "#C4D9B9",
      ink: "#10291F",
      accent: "#245C43",
      chip: "rgba(16,41,31,0.08)",
    },
    icon: "/assets/measy/icon.png",
    shots: [
      {
        src: "/assets/measy/screen-1.jpg",
        alt: "Measy plan screen: a week of dinners with the total against the budget",
      },
      {
        src: "/assets/measy/screen-2.jpg",
        alt: "Measy explore screen: dishes with photos and prices",
      },
      {
        src: "/assets/measy/screen-3.jpg",
        alt: "Measy recipe screen: ingredients, steps and a tailored serving",
      },
    ],
    links: {
      appStore: "https://apps.apple.com/gb/app/measy-meal-planner/id6802489151",
      googlePlay: null,
      website: "https://getmeasy.com",
    },
  },
];
