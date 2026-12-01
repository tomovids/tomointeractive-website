/* ============================================================
   Contact routes.

   `email: null` means "not set up yet" — the UI falls back to the
   primary address below, so nothing ever links to a mailbox that
   doesn't exist. Replace with real aliases as you create them.
   ============================================================ */

export const PRIMARY_EMAIL = "contact@tomointeractive.com";

export interface ContactRoute {
  key: string;
  label: string;
  blurb: string;
  email: string | null;
}

export const CONTACT_ROUTES: ContactRoute[] = [
  {
    key: "business",
    label: "Business enquiries",
    blurb: "New products, scoping and timelines.",
    email: null,
  },
  {
    key: "partnerships",
    label: "Partnerships",
    blurb: "Collaborations, studios and press.",
    email: null,
  },
  {
    key: "general",
    label: "General contact",
    blurb: "Anything else at all.",
    email: PRIMARY_EMAIL,
  },
];

/** Per-app support destinations. `href: null` renders a disabled placeholder. */
export interface SupportLink {
  app: string;
  href: string | null;
}

export const SUPPORT_LINKS: SupportLink[] = [
  // TODO: point this at the Measy support page once it exists.
  { app: "Measy support", href: null },
];

export function resolveEmail(route: ContactRoute): string {
  return route.email ?? PRIMARY_EMAIL;
}
