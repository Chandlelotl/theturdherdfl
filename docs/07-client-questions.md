# 07 — Client Questions & Answers

## ✅ Answered (July 24, 2026, via Laura)

| Question | Answer |
|---|---|
| Billing cadence | **Both weekly and monthly options** → billing toggle on pricing cards, dual prices + 7 payment links |
| Stripe account | Owner will create it, then invite Awais as team member (Developer role) |
| Domain | **TheTurdHerdFL.com** |
| Logo | Laura is double-checking; social links still pending |

## ❓ Still open

1. ⛔ **Exact monthly prices.** "Billed monthly" needs concrete amounts. Recommendation: weekly × 4.33 (average weeks per month), rounded → **$87 / $121 / $165** per month, with add-ons at $13/mo per extra dog and $22/mo oversized yard. Alternative: flat ×4 ($80/$112/$152) — cleaner numbers but she'd undercharge ~8% on average. Her call; building with ×4.33 placeholders meanwhile. *(Blocks live Stripe setup only, not the build.)*
2. ⛔ **Stripe invite** — nudge once the owner has created the account (need Developer team invite to configure).
3. ⛔ **Domain registration** — who buys TheTurdHerdFL.com? If her: I'll send the exact DNS records to point it at Vercel. Worth doing soon so the name doesn't get taken.
4. **Meta Pixel ID** from the FB/IG ads account (launch without it if ads aren't set up yet; add later).
5. **Notification email** — which address should get Stripe's "new subscriber" alerts?
6. **Out-of-area signups** — checkout won't block ZIPs outside the service area; OK to refund/cancel those manually in v1?
7. **Trial terms** — $10 trial = one visit, standard yard? Require the $40 cleanup add-on for yards unscooped 30+ days?
8. **Logo + social links** — chase when Laura reverts.

---

## Draft follow-up message for Laura

> Perfect, thanks Laura! Monthly option is no problem — I'll add a weekly/monthly switch on the pricing cards. One thing I need from her: the exact monthly prices. Since service is weekly either way, my suggestion is weekly price × 4.33 (average weeks in a month), so $87 / $121 / $165 per month for the three plans. The simpler-looking option is ×4 ($80 / $112 / $152) but that slightly undercharges over the year — her call, I'd go with the first.
>
> Also, whenever she creates the Stripe account, just have her invite me as a team member (Settings → Team → Developer role) and I'll set up all the products and checkout from there. And for TheTurdHerdFL.com — should she grab the domain herself (I'll send her exactly what to set), or does she want to share registrar access with me? Better to register it soon before someone takes it.
>
> Build is underway — preview link coming soon 👍
