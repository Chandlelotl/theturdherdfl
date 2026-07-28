/**
 * Single source of truth for Stripe Payment Link URLs + pricing display data.
 * Nothing else in the app may reference a Stripe URL (see CLAUDE.md rule 3).
 *
 * URL lifecycle: placeholders (now) → test-mode links (Phase 3) → live links (Phase 5).
 * Only the `urls` values change between phases.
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
 * MONTHLY PRICES ARE PLACEHOLDERS pending client confirmation (docs/07-client-questions.md Q1).
 * Computed as per-visit × 4.33 weekly visits. Weekly service either way.
 *
 * PASTING STRIPE LINKS — replace the 7 `#stripe-*` placeholders below with the
 * Payment Link URLs from docs/04-stripe-setup.md Step 2. Nothing else changes:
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
      weekly: "https://buy.stripe.com/test_00waEWdtd6b172098Q2Ji00",
      monthly: "https://buy.stripe.com/test_00waEWdtd6b172098Q2Ji00",
    },
    cta: "Claim $10 Trial Sweep",
    features: [],
    oneTime: true,
  },
  basic: {
    id: "basic",
    name: "The Clean Sweep",
    category: "Basic Care",
    price: { weekly: 20, monthly: 87 },
    urls: {
      weekly: "https://buy.stripe.com/test_dRm00icp9fLB1HGacU2Ji01",
      monthly: "https://buy.stripe.com/test_28EcN4cp98j90DCfxe2Ji02",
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
    price: { weekly: 28, monthly: 121 },
    urls: {
      weekly: "https://buy.stripe.com/test_14A9ASah19nd0DCacU2Ji03",
      monthly: "https://buy.stripe.com/test_3cI3cu4WH42T5XWeta2Ji04",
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
    price: { weekly: 38, monthly: 165 },
    urls: {
      weekly: "https://buy.stripe.com/test_4gMaEW4WHeHxdqo3Ow2Ji05",
      monthly: "https://buy.stripe.com/test_14AeVcgFpbvlbigdp62Ji06",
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
