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
    storeName: "Measy: Meal Planner & Recipes",
    category: "Food & Drink",
    platforms: ["iOS"],
    meta: "iOS · Food & Drink · Free with in-app purchases",
    headline: "Dinner,\nsorted.",
    description:
      "Our first consumer app, live on the App Store. Measy plans your week of dinners, prices the shop and tells you what to cook tonight — no recipe rabbit holes, no midweek “what are we eating?”, no food going soft in the bottom of the fridge.",
    features: [
      {
        title: "977 dinners, none of them a project",
        body: "Most land on the table in 15 to 30 minutes. Proper recipes with clear steps, real cost per serving, and photos of what you’re actually making.",
      },
      {
        title: "A shopping list ready before you are",
        body: "Every ingredient grouped the way you walk round the shop, priced for Aldi, Tesco, Lidl, ASDA, Sainsbury’s, Morrisons, Waitrose, Co-op or M&S. Tick as you go.",
      },
      {
        title: "Built around your kitchen",
        body: "Where you shop, what you spend, who you’re feeding and what you don’t eat all shape the week. Don’t fancy one? Swap it — the plan and the list update together.",
      },
      {
        title: "Measy Fit",
        body: "Training for something? Get whole days built around your goal — breakfast, lunch, dinner and snacks — with protein and calories worked out for you.",
      },
    ],
    note: "Designed, built and shipped end to end by the studio. Available in seven languages; charted in the UK Food & Drink top 200 on launch day.",
    layout: "media-right",
    theme: {
      surface: "#C4D9B9",
      ink: "#10291F",
      accent: "#245C43",
      chip: "rgba(16,41,31,0.08)",
    },
    icon: "/assets/measy/icon.webp",
    shots: [
      {
        src: "/assets/measy/screen-plan.webp",
        alt: "Measy plan screen: a week of dinners with the shop total against your budget",
      },
      {
        src: "/assets/measy/screen-explore.webp",
        alt: "Measy explore screen: recipe collections with photos and cost per serving",
      },
      {
        src: "/assets/measy/screen-recipe.webp",
        alt: "Measy recipe screen: ingredients, steps and cost for a tailored serving",
      },
    ],
    links: {
      appStore: "https://apps.apple.com/gb/app/measy-meal-planner-recipes/id6802489151",
      googlePlay: null,
      website: "https://getmeasy.com",
    },
  },
];
