# 06 — Deployment & QA

## Deploy

1. Push repo to GitHub → import into Vercel.
2. Every push = preview URL; use previews for client review (Phase 4).
3. Production domain (client-confirmed): **TheTurdHerdFL.com**. Client purchases at a registrar (Namecheap/GoDaddy) or via Vercel — register soon before it's taken.
4. Add domain in Vercel → Domains; client adds the A/CNAME records Vercel shows (or shares registrar access).
5. Vercel provisions SSL automatically; verify `http://` and `www` both 301 to `https://` apex (or chosen canonical).

## Pre-launch QA checklist

**Devices:** iPhone (Safari), Android (Chrome), plus 1440px desktop.

- [ ] All sections match approved design at 375px and 1440px
- [ ] No horizontal scroll on mobile; tap targets ≥ 44px
- [ ] `View Subscription Plans` smooth-scrolls to pricing
- [ ] Sticky CTA appears after hero, never covers footer phone
- [ ] Phone number launches dialer via `tel:`
- [ ] Billing toggle swaps prices, sub-lines, and button URLs on all 3 cards; defaults to Weekly
- [ ] All 7 checkout paths (3 tiers × weekly/monthly + trial) open the correct **live** Stripe link in a new tab
- [ ] Live checkout shows: correct price + interval, 3 add-ons at the matching interval (trial: 1 add-on), required dropdown, address + phone fields
- [ ] Completed payment redirects to `/thank-you` on the production domain
- [ ] Pixel events verified in Meta Events Manager (Test Events tab): PageView, InitiateCheckout, Purchase
- [ ] Lighthouse mobile ≥ 90 (run on production URL)
- [ ] Meta title/description + OG image render correctly (share the URL in WhatsApp/FB to check)
- [ ] `/thank-you` is noindex
- [ ] One real $10 trial transaction completed → refunded in Dashboard

## Handover to client (send after launch)

Short Loom or written guide covering:
1. Where new subscribers appear (Dashboard → Subscriptions) and what the custom-field answers look like
2. How to cancel/pause a subscriber
3. How to change a price (new price on product → update payment link)
4. How the `BLOCK15` promo code works
5. Who to contact (Awais/Fiverr) for site changes
