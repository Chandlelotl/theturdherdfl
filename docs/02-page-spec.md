# 02 — Page Spec (copy is final, use verbatim)

Route `/`. Sections in order. Approved design screenshots are the visual reference; this doc is the copy + behavior reference.

---

## 1. Hero

- **H1:** Never Scoop Dog Poop Again.
- **Sub:** Orlando's premier eco-friendly yard & pet sanitation. Fast, automated, and 100% reliable.
- **Primary CTA:** `Claim $10 Trial Sweep` → trial payment link (`plans.trial.url`), new tab
- **Secondary link:** `View Subscription Plans` → smooth-scroll to Pricing section
- **Trust badges** (3 micro-icon items):
  - 🌿 Vet-Grade Disinfection Included
  - 🔒 Gate-Lock Video Confirmation Text
  - ⚡ Zero Long-Term Contracts (Cancel Anytime)

## 2. How It Works — 3 step cards

1. **Book in 60 Seconds** — Pick your subscription tier and lock in your schedule online.
2. **We Scoop & Sanitize** — Our team clears the waste, applies pet-safe deodorizing spray, and disinfects equipment between yards.
3. **Peace of Mind** — Get an instant text with video proof confirming your yard is spotless and your gate is latched.

## 3. Why The Turd Herd? — 4-item grid

- **3-Second Gate-Lock Video** — Video proof sent after every sweep so your pets stay safe.
- **Canine Stool Health Alerts** — Immediate texts if our team spots signs of pet digestive issues.
- **Eco-Friendly Sanitation** — 100% plant-based compostable bags and organic, pet-safe yard deodorizer.
- **Block Captain Discounts** — Save 15% when 2 or more neighbors on your street sign up.

## 4. Pricing — 3 cards (stacked on mobile, side-by-side desktop)

**Billing toggle (client-confirmed):** a Weekly / Monthly segmented toggle sits above the cards, defaulting to **Weekly**. Toggling swaps, per card: the displayed price, the billing sub-line ("Billed weekly" / "Billed monthly"), and the button's payment-link URL. Feature lists and card order never change.

- Weekly prices: $20 / $28 / $38 per visit, billed weekly
- Monthly prices: **placeholders pending client confirmation** (see `07-client-questions.md` Q1) — build with $87 / $121 / $165 per month (≈ per-visit × 4.33 weekly visits, weekly service either way)
- Monthly sub-line: "per month · weekly visits included"

Middle card gets a **★ MOST POPULAR ★** ribbon and visual emphasis.

### THE CLEAN SWEEP (Basic Care) — $20 / visit
- Full yard waste scoop
- Waste haul-away
- Gate-Lock Photo Text
- Equipment Disinfection
- Button: `Select Basic Plan` → `plans.basic.url`

### THE HERD STANDARD — ★ MOST POPULAR ★ — $28 / visit
- EVERYTHING IN BASIC
- Pet-Safe Yard Deodorizer
- Gate-Lock VIDEO Text
- Canine Stool Health Alerts
- Button: `Select Standard` → `plans.standard.url`

### THE PRISTINE PAWS (VIP Care) — $38 / visit
- EVERYTHING IN STANDARD
- Patio/Deck Hose-Down
- Turf Sanitizing Spray
- Dog Water Bowl Refresh
- Priority Route Window
- Button: `Select VIP Plan` → `plans.vip.url`

**Note under cards:** "Add-ons available at checkout: first-time/spring cleanup +$40 (yards not scooped in 30+ days) · extra dog past 2 +$3/visit · oversized yard over ¼ acre +$5/visit"

> Buttons resolve to `plans.<tier>.urls.weekly` or `.urls.monthly` based on toggle state.

## 5. Service Areas + Footer

**Heading:** Proudly serving Central Florida

| Area | ZIP codes |
|---|---|
| Oviedo | 32765, 32762, 32766 |
| Lake Mary | 32746, 32795 |
| Dr. Phillips | 32819, 32836 |
| Sanford | 32771, 32773, 32772 |
| East Orlando | 32826 |
| Semoran | 32807, 32822, 32812 |
| Winter Park | 32789, 32792 |

Line: "Don't see your area? Call us — more neighborhoods added on request."

Footer: phone **+1 (407) 534-9484** as `tel:+14075349484` tap-to-call · social icon placeholders (links pending) · © The Turd Herd · Sat–Sun, 7am–7pm.

## 6. Sticky mobile CTA

Bottom bar, mobile only, appears once hero scrolls out of view: `Claim $10 Trial Sweep` → trial link. Must not cover footer phone number (add bottom padding on footer).

---

## Route `/thank-you`

- Heading: **You're in! 🎉**
- Body: "Thanks for joining The Turd Herd. Check your email for your receipt — we'll text you shortly to confirm your first sweep during your preferred window."
- Phone tap-to-call + link back to home.
- This page fires the Pixel `Purchase`/`Subscribe` event (see `05-seo-analytics.md`).

---

## Assets

- Logo: pending from client → use styled text logo until then
- Photos/illustrations: per design screenshots; compress + serve via `next/image`
- Favicon + OG image: derive from logo when received (text-logo version acceptable for preview)
