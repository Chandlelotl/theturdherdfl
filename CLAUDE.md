# CLAUDE.md — The Turd Herd Landing Page

Single-page marketing site for an Orlando pet waste removal subscription business. Converts mobile ad traffic (IG/FB) into Stripe subscribers. Full docs live in `/docs` — read `/docs/00-PHASES.md` for the build plan.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Static generation only — **no API routes, no database, no server code, no env secrets**
- Payments: Stripe Payment Links (hosted checkout). Buttons are plain `<a>` links opening in a new tab.
- Deploy target: Vercel

## Hard rules

1. **Mobile-first.** 80%+ of traffic is mobile. Build every section for ~375px first, then scale up. Pricing cards stack vertically on mobile.
2. **Performance budget:** Lighthouse mobile ≥ 90. Use `next/image`, `next/font`, no heavy client libs, no carousel/animation libraries. Below-fold sections lazy where sensible.
3. **All payment link URLs live in one file:** `lib/plans.ts`. Nothing else references Stripe URLs. Use placeholder URLs (`#stripe-basic` etc.) until test-mode links exist.
4. **Copy is final** and lives in `/docs/02-page-spec.md`. Do not rewrite headlines or feature text.
5. Brand: fresh greens + crisp white, one high-contrast accent (orange or bold yellow) used only for CTAs. Friendly, modern subscription-app feel — not old-school contractor.
6. Two routes only: `/` and `/thank-you`.
7. Sticky bottom CTA bar on mobile after the user scrolls past the hero.
8. Accessibility basics: semantic sections, tap targets ≥ 44px, contrast-safe CTA text, `tel:` link for the phone number.

## Do not

- Add a booking/calendar system (v1 captures a service-window preference inside Stripe checkout instead)
- Collect any customer data on our site (Stripe collects name/email/phone/address)
- Install analytics beyond Meta Pixel + optional GA4 (see `/docs/05-seo-analytics.md`)
