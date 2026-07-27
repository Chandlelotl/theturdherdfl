# 03 — Tech & Architecture

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14+ (App Router) + TypeScript |
| Styling | Tailwind CSS (brand tokens in theme) |
| Payments | Stripe Payment Links — hosted checkout, zero payment code on site |
| Hosting | Vercel (auto SSL, CDN) |
| Analytics | Meta Pixel (+ optional GA4) |

No API routes, no database, no server code, no env secrets. Payment link URLs are public by design.

## End-to-end flow

```
IG/FB ad
  → Landing page /
  → [Select Plan] opens Stripe-hosted checkout (new tab)
      plan + optional add-ons + service-window dropdown
      + name / email / phone / service address (Stripe collects all)
  → Payment success → redirect to /thank-you (Pixel Purchase event)
  → Owner sees new subscriber in Stripe Dashboard / email notification
  → Owner texts customer to confirm first visit
```

## Folder structure

```
/
├── CLAUDE.md
├── docs/                  ← this pack
├── design/                ← approved screenshots (reference only)
├── app/
│   ├── layout.tsx         ← fonts, metadata, Pixel snippet
│   ├── page.tsx           ← composes sections
│   └── thank-you/page.tsx
├── components/
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── WhyUs.tsx
│   ├── Pricing.tsx
│   ├── ServiceAreas.tsx
│   ├── Footer.tsx
│   └── StickyCta.tsx
├── lib/
│   └── plans.ts           ← single source of truth for Stripe URLs + pricing display data
└── public/                ← images, favicon, og image
```

## `lib/plans.ts` shape

```ts
export type Billing = "weekly" | "monthly";

export const plans = {
  trial:    { name: "Trial Sweep", price: { weekly: 10, monthly: 10 }, // one-time, toggle-independent
              urls: { weekly: "#stripe-trial", monthly: "#stripe-trial" } },
  basic:    { name: "The Clean Sweep",
              price: { weekly: 20, monthly: 87 },   // monthly = placeholder, pending client (Q1)
              urls:  { weekly: "#stripe-basic-w", monthly: "#stripe-basic-m" },
              features: ["Full yard waste scoop", "Waste haul-away", "Gate-Lock Photo Text", "Equipment Disinfection"] },
  standard: { name: "The Herd Standard", popular: true,
              price: { weekly: 28, monthly: 121 },  // placeholder
              urls:  { weekly: "#stripe-standard-w", monthly: "#stripe-standard-m" },
              features: ["EVERYTHING IN BASIC", "Pet-Safe Yard Deodorizer", "Gate-Lock VIDEO Text", "Canine Stool Health Alerts"] },
  vip:      { name: "The Pristine Paws",
              price: { weekly: 38, monthly: 165 },  // placeholder
              urls:  { weekly: "#stripe-vip-w", monthly: "#stripe-vip-m" },
              features: ["EVERYTHING IN STANDARD", "Patio/Deck Hose-Down", "Turf Sanitizing Spray", "Dog Water Bowl Refresh", "Priority Route Window"] },
} as const;
```

Swap `urls` values: placeholders → test-mode links (Phase 3) → live links (Phase 5). Nothing else changes. The billing toggle is a small client component (`"use client"`) holding one `Billing` state passed to the pricing cards; everything else stays server components.

## Conventions

- Mobile-first Tailwind (`base` = 375px, then `md:` / `lg:`)
- Checkout links: `<a href={url} target="_blank" rel="noopener">` styled as buttons
- Smooth scroll for `View Subscription Plans` via `scroll-behavior: smooth` + section `id="pricing"`
- Sticky CTA: IntersectionObserver on hero, fixed bottom bar `md:hidden`
- Images: `next/image` with explicit sizes; hero image priority-loaded
- Fonts: one display + one body face via `next/font`, swap enabled
- No client-side state beyond the sticky-bar toggle — keep components server components where possible
