# Tomo Interactive — tomointeractive.com

Marketing site for Tomo Interactive Ltd. Next.js (App Router) exported to static
files and hosted on GitHub Pages.

```
app/
  layout.tsx        Fonts, metadata, JSON-LD, smooth-scroll provider
  page.tsx          Page composition
  globals.css       Design tokens (@theme) + base styles
components/
  Nav, Hero, AppShowcase, Studio, Contact, Footer, Starburst, PhoneMockup
  ui/               MaskedHeading, Reveal, MagneticButton, Label, ArrowIcon
lib/
  apps.ts           Featured apps — THE file to edit to add a product
  contact.ts        Contact routes and support links
  motion.ts         Shared easings, durations, reduced-motion check
public/
  CNAME             Custom domain — do not delete
  assets/           favicon, og-image, touch icon, placeholder app screens
```

## Develop

```bash
npm install
npm run dev
```

Build the static export exactly as CI does:

```bash
npm run build      # writes ./out
```

## Stack

- **Next.js 16** in `output: "export"` mode — GitHub Pages serves static files
  only, so there is no server at runtime. This rules out server components,
  route handlers, ISR and `next/image` optimisation (images are `unoptimized`).
- **Tailwind v4** via `@tailwindcss/postcss`. All design tokens live in the
  `@theme` block in `app/globals.css` — colours, fonts, radii, shadows, easings.
  Change a brand colour there and it propagates everywhere.
- **GSAP + ScrollTrigger** for all animation, **Lenis** for smooth scrolling.
  Motion/Framer is deliberately not used — GSAP already covers component
  micro-interactions, and two animation libraries doing the same job is a
  maintenance tax.

## Adding an app to the portfolio

Edit `lib/apps.ts` and append to `FEATURED_APPS`. Nothing else needs touching —
the showcase renders from that data.

Any field set to `null` renders as a **visible placeholder** on the site rather
than breaking, so missing assets are obvious. Currently null for Measy:

- `logo` — shows a lettermark stand-in
- `links.appStore` / `links.googlePlay` / `links.website` — show disabled
  "soon" chips

Set `layout` to `"media-left"` or `"media-right"` to alternate composition
between products.

### Replacing the placeholder screenshots

`public/assets/placeholders/measy-screen-{1,2,3}.svg` are hand-drawn stand-ins.
Swap them for real captures (portrait, roughly 390×844 logical) and update the
`screens` array. The device frame is CSS, so only the screen image changes.

## Contact details

`lib/contact.ts`. Routes with `email: null` fall back to `PRIMARY_EMAIL`, so no
link ever points at a mailbox that doesn't exist. Replace with real aliases
(`business@`, `partnerships@`) once they're created.

## Known gaps

- Privacy policy and terms pages don't exist; the footer shows them as marked
  placeholders rather than dead links.
- Measy has no support URL yet (`lib/contact.ts`), so it shows a "soon" chip.
- Measy is iOS-only, so no Google Play link is rendered.

## Performance

Mobile was lagging before these were put in; keep them in mind when adding effects.

- **Lenis is dynamically imported and skipped on touch devices.** Phones have
  better native momentum scrolling, and a per-frame scroll callback there is
  pure cost. It is a separate chunk, so phones never download it.
- **The starburst stops morphing on touch.** The morph rewrites an SVG path
  string every frame, which is main-thread work. Touch gets the resting shape
  plus the cheap, GPU-composited rotation.
- **Looping animations park off screen** via `whileVisible()` in `lib/motion.ts`.
  Anything with `repeat: -1` should use it.
- **`backdrop-filter` is removed on touch** (`.nav-glass` in `globals.css`).
  A blurred fixed bar forces iOS to re-blur the page on every scroll frame —
  it was the single most expensive effect on the page.
- **Large blurs shrink to 60px on touch** (`.ambient-blur`).
- **Images are pre-sized WebP.** Static export means `next/image` cannot
  optimise at runtime, so source files must already be the right size. The
  Measy set is 171KB total; it was 721KB as full-size JPEG/PNG.

## Icons

`public/favicon.ico` (16/32/48), `public/assets/favicon.svg`, `icon-32/192/512.png`,
`apple-touch-icon.png` and `site.webmanifest`. The `?v=` on the icon URLs in
`layout.tsx` exists because browsers cache favicons very aggressively — **bump
it whenever the icon changes**, or returning visitors keep the old one.

A root `/favicon.ico` is required: browsers request that path regardless of what
the HTML declares, and without it they fall back to a stale cached icon.

## Accessibility

Every text element was checked against WCAG AA (4.5:1 body, 3:1 large text) and
passes. If you change a colour, re-check — the muted tints are close to the line.

Animation is fully gated behind `prefers-reduced-motion`, and the scroll-reveal
styles are scoped to `.js`, so the page renders complete if JavaScript fails.
