import PricingTable from "@/components/PricingTable";
import { addOns } from "@/lib/plans";

// docs/02-page-spec.md §4 — id="pricing" is the smooth-scroll target for the
// header nav and the hero's "View Subscription Plans".
export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-[70px] bg-surface-tint"
    >
      <div className="mx-auto max-w-[1140px] px-6 pt-[88px] pb-16">
        <div className="reveal mb-5 text-center">
          <p className="mb-3 text-[13px] font-semibold tracking-[0.1em] text-brand-500 uppercase">
            Pricing
          </p>
          <h2
            id="pricing-heading"
            className="font-display text-[clamp(30px,4vw,42px)] font-extrabold tracking-[-0.025em] text-brand-900"
          >
            Pick your plan
          </h2>
          <p className="mx-auto mt-3.5 max-w-[420px] text-base text-ink-muted">
            Billed weekly or monthly. Cancel anytime — no contracts, ever.
          </p>
        </div>

        <PricingTable />

        {/* Add-ons are optional items inside Stripe checkout, not sold here. */}
        <div className="reveal mt-7 rounded-[18px] border border-line-card bg-surface p-7">
          <div className="mb-5 flex flex-wrap items-baseline gap-3">
            <h3 className="font-display text-[19px] font-bold text-brand-900">
              Add-on options
            </h3>
            <p className="text-[13.5px] text-ink-soft">
              Selected at checkout — added where they apply.
            </p>
          </div>

          <ul className="flex flex-col">
            {addOns.map((addOn) => (
              <li
                key={addOn.label}
                className="flex items-center justify-between gap-4 border-t border-line-soft py-3.5"
              >
                <span>
                  <span className="text-[14.5px] font-semibold text-brand-900">
                    {addOn.label}
                  </span>
                  <span className="text-[13px] text-ink-soft">
                    {" "}
                    — {addOn.note}
                  </span>
                </span>
                <span className="text-[14.5px] font-bold whitespace-nowrap text-brand-700">
                  {addOn.priceLabel}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
