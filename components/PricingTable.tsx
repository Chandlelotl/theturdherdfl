"use client";

import { useState } from "react";
import CheckoutLink from "@/components/CheckoutLink";
import { stagger } from "@/lib/motion";
import {
  billingCopy,
  DEFAULT_BILLING,
  maxAnnualSaving,
  planPrice,
  planSubLine,
  planUrl,
  plans,
  pricingTiers,
  trialUrl,
  type Billing,
} from "@/lib/plans";

const BILLINGS: Billing[] = ["weekly", "monthly"];

/**
 * The only client state on the page: which billing interval the cards show
 * (docs/02-page-spec.md §4). The approved design has no toggle — it says
 * "Billed weekly or monthly" — but dual billing is client-confirmed and drives
 * 7 payment links, so the toggle is built in the design's pill language and
 * the static sub-line becomes the live one.
 */
export default function PricingTable() {
  const [billing, setBilling] = useState<Billing>(DEFAULT_BILLING);
  const copy = billingCopy[billing];

  return (
    <>
      <div className="mb-11 flex flex-col items-center gap-4">
        <CheckoutLink
          href={trialUrl}
          planName={plans.trial.name}
          className="press inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-line-pill bg-surface px-5 text-[14.5px] font-semibold text-brand-700 hover:border-brand-500"
        >
          New customer? Claim your $10 Trial Sweep first →
        </CheckoutLink>

        <div
          role="group"
          aria-label="Billing interval"
          className="relative grid grid-cols-2 rounded-[10px] border border-line-pill bg-surface p-1"
        >
          {/* Sliding thumb — one transform, so the label text never reflows. */}
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-lg bg-brand-700 transition-transform duration-[var(--motion-base)] ease-[var(--ease-ui)]"
            style={{
              transform: billing === "monthly" ? "translateX(100%)" : "none",
            }}
          />
          {BILLINGS.map((interval) => {
            const active = billing === interval;
            return (
              <button
                key={interval}
                type="button"
                onClick={() => setBilling(interval)}
                aria-pressed={active}
                className={`press relative z-10 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-6 text-[14.5px] font-semibold ${
                  active ? "text-white" : "text-ink-mid hover:text-brand-700"
                }`}
              >
                {billingCopy[interval].toggleLabel}
              </button>
            );
          })}
        </div>

        {/* The monthly rate is a real discount (×4 not ×4.33), so it has to be
            visible before the toggle is touched — weekly is the default, and
            most visitors never switch. Wording holds in both states, so
            nothing moves when they do. */}
        <p className="text-[13.5px] font-semibold text-brand-500">
          Monthly billing saves up to ${maxAnnualSaving} a year
        </p>
      </div>

      <ul className="grid items-stretch gap-5 sm:grid-cols-[repeat(auto-fit,minmax(272px,1fr))]">
        {pricingTiers.map((plan, i) => (
          <li
            key={plan.id}
            className={`reveal card-lift relative flex flex-col rounded-[18px] bg-surface px-7 py-8 ${
              plan.popular
                ? "border-2 border-brand-700 shadow-[0_16px_40px_rgba(15,36,23,0.1)] hover:shadow-[0_24px_54px_rgba(15,36,23,0.15)]"
                : "border border-line-card hover:border-brand-200 hover:shadow-[0_14px_34px_rgba(15,36,23,0.08)]"
            }`}
            style={stagger(i)}
          >
            {plan.popular && (
              <span className="absolute -top-[13px] left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1.5 text-xs font-bold tracking-[0.06em] whitespace-nowrap text-accent-ink uppercase">
                Most popular
              </span>
            )}

            <p
              className={`text-[12.5px] font-semibold tracking-[0.1em] text-ink-soft uppercase ${
                plan.popular ? "mt-1.5 mb-1.5" : "mb-1.5"
              }`}
            >
              {plan.category}
            </p>
            <h3 className="mb-[22px] font-display text-[22px] font-bold text-brand-900">
              {plan.name}
            </h3>

            {/* `key` on the interval remounts these, replaying the swap
                animation each time the toggle changes. */}
            <p key={billing} className="price-swap flex items-baseline gap-1.5">
              <span className="font-display text-[44px] font-extrabold tracking-[-0.02em] text-brand-900">
                ${planPrice(plan, billing)}
              </span>
              <span className="text-[15px] text-ink-soft">
                {copy.priceSuffix}
              </span>
            </p>
            <p
              key={`${billing}-sub`}
              className="price-swap mt-1 mb-[26px] text-[13px] text-ink-soft"
            >
              {planSubLine(plan, billing)}
            </p>

            <ul className="mb-[30px] flex flex-1 flex-col gap-[13px]">
              {plan.features.map((feature, featureIndex) => (
                <li
                  key={feature}
                  className={`flex gap-2.5 text-[14.5px] leading-[1.5] ${
                    featureIndex === 0 && feature.startsWith("EVERYTHING")
                      ? "font-semibold text-brand-900"
                      : "text-ink-warm"
                  }`}
                >
                  <span aria-hidden="true" className="font-bold text-brand-500">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <CheckoutLink
              href={planUrl(plan, billing)}
              planName={`${plan.name} (${billing})`}
              className={`press flex min-h-[48px] items-center justify-center rounded-[11px] px-5 text-[15px] font-bold ${
                plan.popular
                  ? "bg-accent text-accent-ink shadow-[0_2px_10px_rgba(255,122,26,0.28)] hover:brightness-105 hover:shadow-[0_8px_22px_rgba(255,122,26,0.34)]"
                  : "border-[1.5px] border-brand-700 bg-surface text-brand-700 hover:bg-brand-700 hover:text-white"
              }`}
            >
              {plan.cta}
            </CheckoutLink>
          </li>
        ))}
      </ul>
    </>
  );
}
