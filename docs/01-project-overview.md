# 01 — Project Overview

## Business

**The Turd Herd** — pet waste removal (dog poop scooping + yard sanitation) serving the Orlando, FL area. Subscription model billed per visit. Service initially **weekends only, 7am–7pm Sat–Sun**.

Service areas: Oviedo, Lake Mary, Dr. Phillips, Sanford, East Orlando, Semoran, Winter Park (ZIPs in `02-page-spec.md`), more on inquiry. Phone: +1 (407) 534-9484.

## Goal

One page, one job: convert local homeowners arriving from Instagram/Facebook mobile ads into paying subscribers via Stripe checkout. Secondary conversion: the $10 trial sweep as a low-friction entry offer.

## Audience & context

- 80%+ mobile traffic from paid social — page must load fast and be scannable in seconds
- Visitors are warm (clicked an ad) — minimize steps between landing and payment: **landing page → Stripe checkout, 2 taps**

## Scope

**In:** 1-page site + `/thank-you`, Stripe products/links setup, SEO metadata + LocalBusiness schema, Meta Pixel, deployment to custom domain with SSL, iOS/Android QA, client handover notes.

**Out (v1):** calendar/time-slot booking (preference dropdown in checkout instead), customer dashboard, CMS/blog, service-area ZIP validation, email automation. Any of these = separate scope/quote.

## Success criteria

1. All 7 checkout paths (3 tiers × weekly/monthly + trial) complete end-to-end on the live domain (**TheTurdHerdFL.com** — confirmed by client)
2. Checkout captures: plan, add-ons, preferred service window, full name, email, phone, service address + ZIP
3. Lighthouse mobile ≥ 90; layout verified on iOS Safari + Android Chrome
4. Owner can self-serve in Stripe Dashboard (view subscribers, edit prices) without developer help
