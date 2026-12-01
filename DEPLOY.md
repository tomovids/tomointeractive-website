# Deployment — tomointeractive.com

## Live configuration

| Thing | Value |
|---|---|
| Host | **GitHub Pages**, from `tomovids/tomointeractive-website` (public) |
| Build | GitHub Actions → `npm ci && npm run build` → publishes `out/` |
| Nameservers | `nse1–nse4.squarespacedns.com` — DNS managed by Squarespace |
| A records (`@`) | `185.199.108–111.153` — GitHub Pages |
| `www` | CNAME → `tomovids.github.io` |
| HTTPS | Enforced. Let's Encrypt certificate |
| MX (email) | `aspmx.l.google.com` + alts — **Google Workspace** |

> ### ⚠️ Never touch the MX records
> `contact@tomointeractive.com` is delivered by Google Workspace. Changing the
> A/CNAME records is safe; moving nameservers off Squarespace breaks email
> unless the MX records are recreated first.

> ### ⚠️ Never delete `public/CNAME`
> It is what binds the custom domain. Without it Pages reverts to the
> `github.io` URL. CI fails the build if it goes missing from the export.

## How a deploy works

Push to `main` → Actions runs lint, type check and build → the contents of
`out/` are published. Nothing else is deployed.

This is why `README.md`, `DEPLOY.md` and the source are **not** reachable on the
live site — only built output is uploaded. (Before the Next.js rebuild the whole
repo root was published, which did expose those files.)

## The repo is public — is that a problem?

No. GitHub Pages sites are publicly readable regardless of repo visibility, and
everything here is client-side code a visitor's browser downloads anyway. There
are no secrets in the repo. Private-repo Pages would also require a paid plan.

If secrets ever become necessary (an API key for a form backend, say), they must
**not** go in this repo — a static export has no server to hide them. Use a
form service endpoint or a separate serverless function.

## Rolling back

Re-run an older successful workflow from the Actions tab, or revert the commit
and push. Each deploy fully replaces the published output.

## Post-launch checklist

- [x] HTTPS with a valid certificate
- [x] `www` resolves and serves the site
- [x] Google Workspace MX intact
- [x] Statutory trading disclosure in the footer (company no. 17045564)
- [ ] Replace Measy placeholder screenshots with real captures
- [ ] Add Measy App Store / Google Play / website URLs (`lib/apps.ts`)
- [ ] Create privacy policy and terms pages, then link them in `Footer.tsx`
- [ ] Send a test email to `contact@tomointeractive.com`
- [ ] Check the social card renders (paste the URL into Slack/Discord)
