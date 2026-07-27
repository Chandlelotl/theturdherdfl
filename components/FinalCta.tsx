import CheckoutLink from "@/components/CheckoutLink";
import { plans, trialUrl } from "@/lib/plans";

// Closing CTA band from the approved design.
export default function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-brand-700">
      <div className="reveal mx-auto max-w-[1140px] px-6 py-[88px] text-center">
        <h2
          id="final-cta-heading"
          className="mb-3.5 font-display text-[clamp(30px,4.6vw,48px)] font-extrabold tracking-[-0.03em] text-balance text-white"
        >
          Your yard. Spotless. This week.
        </h2>
        <p className="mb-8 text-[17px] text-on-dark">
          Try your first sweep for just $10 — no contract, cancel anytime.
        </p>
        <CheckoutLink
          href={trialUrl}
          planName={plans.trial.name}
          className="press inline-flex min-h-[52px] items-center justify-center rounded-xl bg-accent px-8 text-[17px] font-bold text-accent-ink hover:brightness-105 hover:shadow-[0_10px_26px_rgba(255,122,26,0.34)]"
        >
          {plans.trial.cta}
        </CheckoutLink>
      </div>
    </section>
  );
}
