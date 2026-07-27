# 00 — Build Phases

Work top to bottom. One phase ≈ one Claude Code session. Don't start a phase until the previous one's acceptance criteria pass.

---

## Phase 0 — Prerequisites (Awais, not Claude Code)

- [ ] Send client questions from `07-client-questions.md` to Laura
- [ ] Get design screenshots into the repo (`/design` folder) for reference
- [ ] Decide repo host (GitHub) + create Vercel project

**Not blocking:** client answers. Phases 1–2 use placeholders.

---

## Phase 1 — Scaffold

**Read:** `CLAUDE.md`, `03-tech-architecture.md`

- [ ] `create-next-app` with TypeScript + Tailwind + App Router
- [ ] Folder structure per `03-tech-architecture.md`
- [ ] `lib/plans.ts` with all tiers, add-on notes, and placeholder payment-link URLs
- [ ] Global styles: brand colors as Tailwind theme tokens, fonts via `next/font`
- [ ] Empty section components rendered in order on `/` + bare `/thank-you` route

**Accept:** `npm run build` passes; page renders all section placeholders on mobile viewport.

---

## Phase 2 — Build sections

**Read:** `02-page-spec.md` (copy is final — use verbatim)

- [ ] Hero (headline, sub, 2 CTAs, 3 trust badges)
- [ ] How It Works (3 steps)
- [ ] Why The Turd Herd (4-item grid)
- [ ] Pricing (3 cards, MOST POPULAR ribbon on Herd Standard, add-on note)
- [ ] Weekly/Monthly billing toggle above the cards (swaps displayed price, billing note, and button URLs — see `02-page-spec.md` §4)
- [ ] Service areas + footer (areas, ZIPs, tap-to-call phone, social placeholders)
- [ ] Sticky mobile CTA bar (appears after hero scrolls out)
- [ ] `/thank-you` page content
- [ ] Match approved design screenshots for layout/spacing/colors

**Accept:** Visual pass vs screenshots at 375px and 1440px; all CTAs point at `lib/plans.ts` entries; smooth-scroll from "View Subscription Plans" to pricing works.

---

## Phase 3 — Stripe (test mode) + wiring

**Read:** `04-stripe-setup.md`

- [ ] Create products/prices in Stripe **test mode** — each recurring product needs a weekly AND a monthly price (see setup doc)
- [ ] Create **7 payment links** (3 tiers × weekly/monthly + trial) with add-ons, dropdown, address/phone collection, thank-you redirect
- [ ] Paste test-mode URLs into `lib/plans.ts` (both intervals per tier)
- [ ] Full test checkout on each link with test card `4242 4242 4242 4242` — verify dropdown value, add-ons, and address appear on the Stripe session/subscription; verify the toggle sends users to the right link
- [ ] Meta Pixel + SEO per `05-seo-analytics.md` (Pixel ID can be placeholder until client provides)

**Accept:** All 7 checkout paths complete in test mode and redirect to `/thank-you`.

---

## Phase 4 — Client review

- [ ] Deploy to Vercel preview URL, send to Laura
- [ ] Collect feedback, apply revisions
- [ ] Get sign-off on copy, design, and checkout flow

---

## Phase 5 — Go live

**Read:** `06-deployment-qa.md`

- [ ] Recreate products + payment links in **live mode** (test-mode objects don't transfer)
- [ ] Swap URLs in `lib/plans.ts`, add real Pixel ID, logo, social links
- [ ] Connect custom domain + verify HTTPS
- [ ] QA checklist in `06-deployment-qa.md` (iOS Safari, Android Chrome)
- [ ] One real live-mode transaction on the $10 trial link → refund
- [ ] Handover note to client: how to view subscribers, change prices, pause/cancel a customer, use the promo code

**Accept:** Live site on custom domain, all buttons hit live checkout, Lighthouse mobile ≥ 90.
