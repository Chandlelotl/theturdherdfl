# 05 — SEO & Analytics

## Meta tags (app/layout.tsx metadata)

- **Title:** `The Turd Herd | Orlando Pet Waste Removal & Yard Care`
- **Description:** `Eco-friendly dog poop removal in Orlando, FL. Vet-grade yard sanitizing, gate-lock video confirmation, and instant 60-second online booking.`
- Canonical: production domain
- OpenGraph + Twitter card: title, description, OG image (1200×630, brand green + logo/text-logo)
- `viewport` default, `themeColor` brand green
- `/thank-you`: `robots: noindex`

## Structured data (JSON-LD in `/` head)

`LocalBusiness` schema:
- `name`: The Turd Herd
- `telephone`: +1-407-534-9484
- `areaServed`: array of the 15 service ZIP codes
- `address`: `addressLocality` Orlando, `addressRegion` FL
- `openingHoursSpecification`: Saturday–Sunday 07:00–19:00
- `url`, `image`/`logo` when available
- `priceRange`: `$20–$38 per visit`

## Meta Pixel (traffic source is IG/FB ads)

Pixel ID from client (Q4). Base snippet in `layout.tsx` via `next/script` (`afterInteractive`).

| Event | Where |
|---|---|
| `PageView` | Every page (base snippet) |
| `ViewContent` | Pricing section scrolled into view (optional) |
| `InitiateCheckout` | Click on any plan/trial button (content_name = plan) |
| `Purchase` (or `Subscribe`) | `/thank-you` page load |

Note: value on `Purchase` is unknown client-side (add-ons vary) — fire without value, or use tier default. Fine for ad optimization at this scale.

GA4: optional, only if client asks.

## Performance (ranking + ad quality)

- Lighthouse mobile ≥ 90 target
- LCP element = hero headline/image → priority image, preloaded font
- No layout shift from sticky bar (fixed overlay, footer bottom-padding)
- All images `next/image`, correctly sized, webp/avif
