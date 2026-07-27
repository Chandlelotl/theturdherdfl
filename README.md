# The Turd Herd — Landing Page

Single-page marketing site for an Orlando pet waste removal subscription business. Converts IG/FB ad traffic into Stripe subscribers.

- **Rules for this repo:** [`CLAUDE.md`](CLAUDE.md)
- **Build plan:** [`docs/00-PHASES.md`](docs/00-PHASES.md)
- **Copy (final, verbatim):** [`docs/02-page-spec.md`](docs/02-page-spec.md)

## Run it

```bash
npm install
npm run dev
```

Node `^20.19.0 || ^22.13.0 || >=24` (see `.nvmrc`). `npm run build` for the production bundle, `npm run start` to serve it, `npm run lint` for ESLint.

## Shape

Static generation only — no API routes, no database, no server code, no env secrets. Checkout is Stripe Payment Links, so payment buttons are plain `<a>` tags to hosted pages.

```
app/         layout (fonts, metadata, Pixel), / and /thank-you,
             build-time OG image + favicon, robots, sitemap
components/  one file per page section, plus CheckoutLink / Wordmark
lib/         plans.ts (Stripe URLs + pricing), site.ts (business facts),
             analytics.ts (Meta Pixel)
docs/        project docs pack — the functional source of truth
design/      approved client screenshots (visual source of truth)
```

Everything is a server component except three leaves: the billing toggle (`PricingTable`), the sticky CTA bar, and `CheckoutLink`.

## The two files you'll edit

**`lib/plans.ts`** — the only place Stripe URLs live. It holds all tiers with dual weekly/monthly prices and URLs; a comment at the top maps each of the 7 Payment Links to its key. Swap placeholders → test-mode links (Phase 3) → live links (Phase 5); nothing else changes.

**`lib/analytics.ts`** — set `META_PIXEL_ID` to the real numeric ID. Until then the Pixel snippet is deliberately not injected, so there are no failing requests on preview builds.

## Status

Phases 1–2 complete; Phase 3 done except the Stripe links themselves.

Still pending from the client: final monthly prices (currently ×4.33 placeholders), logo artwork, social profile URLs, and the Meta Pixel ID. See [`docs/07-client-questions.md`](docs/07-client-questions.md).

## Deploy

Push to GitHub → import into Vercel → add `TheTurdHerdFL.com`. Full checklist in [`docs/06-deployment-qa.md`](docs/06-deployment-qa.md).
