# 04 — Stripe Setup (Dashboard, no code)

Everything below is done in the Stripe Dashboard. Do it all in **test mode** first (Phase 3), then repeat in **live mode** (Phase 5) — test-mode products/links do not carry over.

**Client-confirmed:** both weekly AND monthly billing options. That means every recurring product gets **two prices** (weekly + monthly), and each tier gets **two payment links**. 7 links total.

## Who does this

Owner is creating the Stripe account (confirmed via Laura). Once created, she invites Awais: Settings → Team → invite with **Developer** role. Awais configures everything below.

## Step 1 — Create products & prices (Product catalog → + Add product)

Add both prices on the same product (product → "+ Add another price").

| Product | Weekly price | Monthly price | Notes |
|---|---|---|---|
| Trial Sweep | $10.00 one-time | — | Single one-time price |
| The Clean Sweep | $20.00 / week | ⚠️ $87 / month | Monthly amounts are ×4.33 placeholders — confirm with client (Q1) before live mode |
| The Herd Standard | $28.00 / week | ⚠️ $121 / month | |
| The Pristine Paws | $38.00 / week | ⚠️ $165 / month | |
| First-Time / Spring Cleanup | $40.00 one-time | — | One-time works on both link types |
| Extra Dog | $3.00 / week | ⚠️ $13 / month | Stripe requires recurring add-on interval to **match the plan's interval** — hence dual prices here too |
| Oversized Yard (>¼ acre) | $5.00 / week | ⚠️ $22 / month | |

Service is weekly regardless of billing cadence — monthly is just fewer charges. Monthly ≈ weekly × 4.33 (avg weeks/month), rounded. If the client prefers flat ×4 ($80/$112/$152), she undercharges ~8% — flag this to her, it's her call.

## Step 2 — Create 7 payment links (Payment Links → + New)

| Link | Main price | Optional items (matching interval) |
|---|---|---|
| Trial | Trial Sweep $10 one-time | Cleanup $40 |
| Basic Weekly | Clean Sweep $20/wk | Cleanup $40 · Extra Dog $3/wk (adjustable qty) · Oversized $5/wk |
| Basic Monthly | Clean Sweep $87/mo | Cleanup $40 · Extra Dog $13/mo (adjustable qty) · Oversized $22/mo |
| Standard Weekly | Herd Standard $28/wk | same weekly add-ons |
| Standard Monthly | Herd Standard $121/mo | same monthly add-ons |
| VIP Weekly | Pristine Paws $38/wk | same weekly add-ons |
| VIP Monthly | Pristine Paws $165/mo | same monthly add-ons |

On **every** link:

1. **Optional items:** click **+ Add recommended products**, select the interval-matching add-on prices per the table. Extra Dog: enable **adjustable quantity** (min 1, max ~8 — quantity = number of extra dogs).
2. **Custom field** (Advanced options → Custom fields → Add):
   - Type: **Dropdown**, Required: yes
   - Label: `Preferred service window`
   - Options: `Saturday morning` / `Saturday evening` / `Sunday morning` / `Sunday evening`
3. **Options section:**
   - Collect customers' addresses → **Billing and shipping addresses**, ship-to country: **United States only** (shipping address = service address)
   - **Require customers to provide a phone number** ✓
   - Allow promotion codes ✓
4. **After payment:** redirect to `https://theturdherdfl.com/thank-you` (test mode: the Vercel preview URL).
5. **Branding** (Settings → Branding, once): logo (when received), brand green, accent color on the pay button.

Copy each URL into `lib/plans.ts` under the matching `urls.weekly` / `urls.monthly` key.

## Step 3 — Block Captain discount

Product catalog → Coupons → **+ New**: 15% off, duration **forever** (applies to every invoice) → create promotion code `BLOCK15`. Works on both intervals. Neighbor verification is manual/honor-system in v1.

## Step 4 — Notifications

Settings → Notifications: enable email for successful payments so the owner learns about new subscribers immediately. Confirm receiving email with client (Q4).

## Step 5 — Test (test mode)

Run checkout on **all 7 links** with card `4242 4242 4242 4242`, any future expiry/CVC. Verify in Dashboard → Payments/Subscriptions:
- [ ] Correct plan + add-on amounts, correct billing interval on the subscription
- [ ] Dropdown answer visible (Payment details → Custom fields)
- [ ] Name, email, phone, shipping (service) address captured
- [ ] Redirect to `/thank-you`
- [ ] Extra Dog quantity honored

## Step 6 — Go live (Phase 5)

Confirm final monthly amounts with client first, then repeat Steps 1–4 in live mode, swap URLs in `lib/plans.ts`, run one real $10 trial transaction and refund it.

## Where the data lands (owner's daily view)

- New subscribers: Dashboard → **Subscriptions** (billing interval shown per subscriber)
- Service address: on the customer/payment → shipping details
- Preferred window: payment → **Custom fields**
- Cancel/pause: open the subscription → Cancel or Pause collection
- Change prices later: add a new price on the product → update the payment link (existing subscribers keep their old price unless migrated)

## Known limitations (accepted for v1)

- Custom fields are informational only — they never change the charge amount (that's why add-ons are optional *items*, not fields).
- Max 3 custom fields per link (we use 1; 2 spare for e.g. "gate code" later).
- No real time-slot booking — dropdown is a preference, owner confirms manually by text.
- No ZIP validation at checkout — out-of-area signups handled manually (refund/cancel).
- Monthly billing charges a fixed amount regardless of 4- vs 5-week months — the ×4.33 pricing averages this out.
