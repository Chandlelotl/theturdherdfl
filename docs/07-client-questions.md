# 07 — Client Questions & Answers

## ✅ Answered (July 24, 2026, via Laura)

| Question | Answer |
|---|---|
| Billing cadence | **Both weekly and monthly options** → billing toggle on pricing cards, dual prices + 7 payment links |
| Stripe account | Owner will create it, then invite Awais as team member (Developer role) |
| Domain | **TheTurdHerdFL.com** |
| Logo | Laura is double-checking; social links still pending |

## ✅ Answered (August 5, 2026, via Laura)

| Question | Answer |
|---|---|
| Monthly pricing | **Take the discount** → ×4 not ×4.33, so **$80 / $112 / $152** per month. Saves the customer one monthly payment a year; the cards surface it as "save $80/$112/$152 a year". |
| Photos | None yet — new business. Stock imagery stays for now. |
| Stripe live account | Done and activated. All 7 live Payment Links built in `acct_1TxpFwPbz1Xs2Wny`. |

## ❓ Still open

1. ⛔ **DNS for TheTurdHerdFL.com.** Registered at GoDaddy (expires 2027-07-27) but still pointing at GoDaddy parking, so the apex 404s. The live Stripe links already redirect to `https://theturdherdfl.com/thank-you`, so **until DNS is switched, anyone who pays lands on a parked page.** Blocks launch, nothing else.
2. **Trial terms** — $10 trial = one visit, standard yard? Require the $40 cleanup add-on for yards unscooped 30+ days? Matters now that the trial link is live and it's the cheapest thing to click.
3. **Notification email** — Laura needs to switch on her own Stripe payment alerts (Settings → Communication preferences); the ones enabled so far are scoped to Awais's login only.
4. **Meta Pixel ID** from the FB/IG ads account (site launches fine without it; no ad attribution until it's in).
5. **Out-of-area signups** — checkout won't block ZIPs outside the service area; OK to refund/cancel those manually in v1?
6. **Social links** — Facebook / Instagram URLs for the footer.
7. **Higher-resolution logo** — current source artwork is only 322px, which caps how large it can render.

## 🧹 Housekeeping in the live Stripe account

- The three original monthly links ($87 / $121 / $165) are **deactivated**, not deleted — reactivate from the dashboard if the discount is ever reversed.
- Several products carry duplicate prices from repeated copy-to-live runs (Oversized Yard has four identical $22/mo prices). Harmless, but worth archiving the unused ones before launch so the catalogue stays readable.
- Monthly add-ons stayed at the ×4.33 rate ($13/mo extra dog, $22/mo oversized yard) rather than being discounted alongside the plans — Laura only confirmed the discount on the core plans. Flag if she wants them aligned to ×4 ($12 / $20).

---

## Draft follow-up message for Laura

> Perfect, thanks Laura! Monthly option is no problem — I'll add a weekly/monthly switch on the pricing cards. One thing I need from her: the exact monthly prices. Since service is weekly either way, my suggestion is weekly price × 4.33 (average weeks in a month), so $87 / $121 / $165 per month for the three plans. The simpler-looking option is ×4 ($80 / $112 / $152) but that slightly undercharges over the year — her call, I'd go with the first.
>
> Also, whenever she creates the Stripe account, just have her invite me as a team member (Settings → Team → Developer role) and I'll set up all the products and checkout from there. And for TheTurdHerdFL.com — should she grab the domain herself (I'll send her exactly what to set), or does she want to share registrar access with me? Better to register it soon before someone takes it.
>
> Build is underway — preview link coming soon 👍
