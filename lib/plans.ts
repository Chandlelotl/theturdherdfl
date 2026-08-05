/**
 * Single source of truth for Stripe Payment Link URLs + pricing display data.
 * Nothing else in the app may reference a Stripe URL (see CLAUDE.md rule 3).
 *
 * URL lifecycle: placeholders → sandbox links → LIVE links (where we are now).
 * These take real money. The sandbox equivalents live in the separate sandbox
 * account and are no longer referenced anywhere.
 */

export type Billing = "weekly" | "monthly";

export type PlanId = "trial" | "basic" | "standard" | "vip";

export type Plan = {
  /** Stable key, matches the object key + the Stripe product naming. */
  id: PlanId;
  /** Display name (copy is final — see docs/02-page-spec.md). */
  name: string;
  /** Small uppercase label above the name on the pricing card (design). */
  category?: string;
  /** Dollars, whole numbers. Trial is one-time so both intervals match. */
  price: Record<Billing, number>;
  /** One Stripe Payment Link per interval. 7 links total across all plans. */
  urls: Record<Billing, string>;
  /** Label on the plan's CTA button. */
  cta: string;
  /** Bullet list shown on the pricing card. Never changes with the toggle. */
  features: readonly string[];
  /** Middle card gets the ★ MOST POPULAR ★ ribbon. */
  popular?: boolean;
  /** Trial is a one-time charge — the billing toggle does not apply to it. */
  oneTime?: boolean;
};

/**
 * MONTHLY PRICES ARE CLIENT-CONFIRMED (Laura, Aug 5 2026 — docs/07-client-questions.md Q1).
 * Service is weekly on every plan; the interval only changes how it's billed.
 *
 * Monthly is deliberately the cheaper option: per-visit × 4 rather than the
 * true × 4.33 average. That's ~7.6% off, and over a year it works out to
 * exactly one monthly payment free (52 weekly charges vs 12 monthly ones).
 * The discount is the whole point — it's what gives a customer a reason to
 * pick monthly — so the cards surface it via planAnnualSaving() below.
 *
 * The 7 URLs below map 1:1 to live Payment Links in acct_1TxpFwPbz1Xs2Wny.
 * Each collects name/email/phone/address, offers the interval-matched add-ons,
 * requires the service-window dropdown, and redirects to /thank-you:
 *
 *   Trial            → trial.urls.weekly   (also serves monthly; one-time charge)
 *   Basic Weekly     → basic.urls.weekly
 *   Basic Monthly    → basic.urls.monthly
 *   Standard Weekly  → standard.urls.weekly
 *   Standard Monthly → standard.urls.monthly
 *   VIP Weekly       → vip.urls.weekly
 *   VIP Monthly      → vip.urls.monthly
 *
 * Each link's "After payment" redirect must point at <site>/thank-you — the
 * Pixel Purchase event fires there.
 */
export const plans = {
  trial: {
    id: "trial",
    name: "Trial Sweep",
    price: { weekly: 10, monthly: 10 },
    urls: {
      weekly: "https://buy.stripe.com/14A4gBd4c8Wf5Wj4wgbsc01",
      monthly: "https://buy.stripe.com/14A4gBd4c8Wf5Wj4wgbsc01",
    },
    cta: "Claim $10 Trial Sweep",
    features: [],
    oneTime: true,
  },
  basic: {
    id: "basic",
    name: "The Clean Sweep",
    category: "Basic Care",
    price: { weekly: 20, monthly: 80 },
    urls: {
      weekly: "https://buy.stripe.com/bJe3cxc08egz0BZ9QAbsc02",
      monthly: "https://buy.stripe.com/cNi4gB9S01tN84r9QAbsc07",
    },
    cta: "Select Basic Plan",
    features: [
      "Full yard waste scoop",
      "Waste haul-away",
      "Gate-Lock Photo Text",
      "Equipment Disinfection",
    ],
  },
  standard: {
    id: "standard",
    name: "The Herd Standard",
    category: "Standard Care",
    popular: true,
    price: { weekly: 28, monthly: 112 },
    urls: {
      weekly: "https://buy.stripe.com/00w9AVe8ggoH0BZ3scbsc00",
      monthly: "https://buy.stripe.com/5kQ7sNe8g6O784r0g0bsc08",
    },
    cta: "Select Standard",
    features: [
      "EVERYTHING IN BASIC",
      "Pet-Safe Yard Deodorizer",
      "Gate-Lock VIDEO Text",
      "Canine Stool Health Alerts",
    ],
  },
  vip: {
    id: "vip",
    name: "The Pristine Paws",
    category: "VIP Care",
    price: { weekly: 38, monthly: 152 },
    urls: {
      weekly: "https://buy.stripe.com/cNi00laW4a0jgAX4wgbsc03",
      monthly: "https://buy.stripe.com/3cIfZjc081tN4SfgeYbsc09",
    },
    cta: "Select VIP Plan",
    features: [
      "EVERYTHING IN STANDARD",
      "Patio/Deck Hose-Down",
      "Turf Sanitizing Spray",
      "Dog Water Bowl Refresh",
      "Priority Route Window",
    ],
  },
} as const satisfies Record<PlanId, Plan>;

/** Subscription tiers in card order (trial is the hero CTA, not a pricing card). */
export const pricingTiers: readonly Plan[] = [
  plans.basic,
  plans.standard,
  plans.vip,
];

/** Toggle default. */
export const DEFAULT_BILLING: Billing = "weekly";

/** Copy that swaps with the billing toggle (docs/02-page-spec.md §4). */
export const billingCopy: Record<
  Billing,
  { toggleLabel: string; priceSuffix: string; subLine: string }
> = {
  weekly: {
    toggleLabel: "Weekly",
    priceSuffix: "/ visit",
    subLine: "Billed weekly",
  },
  monthly: {
    toggleLabel: "Monthly",
    priceSuffix: "/ month",
    subLine: "per month · weekly visits included",
  },
};

/**
 * What a customer saves over a year by paying monthly instead of weekly —
 * 52 weekly charges against 12 monthly ones. Falls out of the ×4 monthly
 * rate, and lands on exactly one monthly payment for every tier.
 */
export function planAnnualSaving(plan: Plan): number {
  if (plan.oneTime) return 0;
  return plan.price.weekly * 52 - plan.price.monthly * 12;
}

/**
 * Sub-line under the price. Monthly names the saving in dollars rather than a
 * percentage — concrete beats abstract — and keeps "weekly visits" in view so
 * nobody reads "monthly" as one visit a month.
 */
export function planSubLine(plan: Plan, billing: Billing): string {
  if (billing === "weekly") return billingCopy.weekly.subLine;
  return `Weekly visits · save $${planAnnualSaving(plan)}/year`;
}

/** Biggest saving across the tiers — drives the hint under the toggle. */
export const maxAnnualSaving: number = Math.max(
  ...pricingTiers.map(planAnnualSaving),
);

/**
 * Optional items the customer adds inside Stripe checkout — not sold on this site.
 * Configured as add-on line items on each Payment Link (docs/04-stripe-setup.md).
 */
export const addOns = [
  {
    label: "First-Time / Spring Cleanup",
    note: "yards not scooped in 30+ days",
    priceLabel: "+$40",
  },
  {
    label: "Extra Dog Fee",
    note: "past 2 dogs, per dog",
    priceLabel: "+$3/visit",
  },
  {
    label: "Oversized Yard",
    note: "larger than ¼ acre",
    priceLabel: "+$5/visit",
  },
] as const;

/** Verbatim note rendered under the pricing cards. */
export const addOnNote =
  "Add-ons available at checkout: first-time/spring cleanup +$40 (yards not scooped in 30+ days) · extra dog past 2 +$3/visit · oversized yard over ¼ acre +$5/visit";

/** The trial is a one-time charge, so it has a single link regardless of toggle. */
export const trialUrl = plans.trial.urls.weekly;

/** Resolves the right Payment Link for a plan at the current toggle state. */
export function planUrl(plan: Plan, billing: Billing): string {
  return plan.oneTime ? plan.urls.weekly : plan.urls[billing];
}

/** Displayed price for a plan at the current toggle state. */
export function planPrice(plan: Plan, billing: Billing): number {
  return plan.oneTime ? plan.price.weekly : plan.price[billing];
}
