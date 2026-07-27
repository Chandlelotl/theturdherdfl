import Image from "next/image";
import CheckoutLink from "@/components/CheckoutLink";
import { enterDelay, STAGGER_MS } from "@/lib/motion";
import { plans, trialUrl } from "@/lib/plans";
import { heroImage } from "@/lib/site";

// docs/02-page-spec.md §1 — copy verbatim; layout from the approved design.
const trustBadges = [
  { icon: "🌿", label: "Vet-Grade Disinfection Included" },
  { icon: "🔒", label: "Gate-Lock Video Confirmation Text" },
  { icon: "⚡", label: "Zero Long-Term Contracts (Cancel Anytime)" },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-gradient-to-b from-surface-hero to-surface"
    >
      <div className="mx-auto flex max-w-[1140px] flex-wrap items-center gap-14 px-6 pt-[72px] pb-20">
        <div className="min-w-[300px] flex-[1_1_460px]">
          <p
            className="enter mb-[18px] text-[13px] font-semibold tracking-[0.1em] text-brand-500 uppercase"
            style={enterDelay(0)}
          >
            Pet waste removal · Orlando, FL
          </p>

          <h1
            id="hero-heading"
            className="enter mb-5 font-display text-[clamp(40px,5.6vw,62px)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance text-brand-900"
            style={enterDelay(70)}
          >
            Never Scoop Dog Poop Again.
          </h1>

          <p
            className="enter mb-8 max-w-[500px] text-[clamp(17px,2vw,19px)] leading-[1.6] text-pretty text-ink-muted"
            style={enterDelay(140)}
          >
            Orlando&apos;s premier eco-friendly yard &amp; pet sanitation. Fast,
            automated, and 100% reliable.
          </p>

          <div
            className="enter mb-9 flex flex-wrap items-center gap-3.5"
            style={enterDelay(210)}
          >
            <CheckoutLink
              href={trialUrl}
              planName={plans.trial.name}
              className="press inline-flex min-h-[52px] items-center justify-center rounded-xl bg-accent px-7 text-[16.5px] font-bold text-accent-ink shadow-[0_2px_10px_rgba(255,122,26,0.28)] hover:brightness-105 hover:shadow-[0_8px_22px_rgba(255,122,26,0.34)]"
            >
              {plans.trial.cta}
            </CheckoutLink>
            <a
              href="#pricing"
              className="press inline-flex min-h-[52px] items-center px-2.5 text-[15.5px] font-semibold text-brand-700 hover:text-brand-500"
            >
              View Subscription Plans →
            </a>
          </div>

          <ul className="flex flex-col gap-[11px] border-t border-line-hero pt-6">
            {trustBadges.map((badge, i) => (
              <li
                key={badge.label}
                className="enter flex items-center gap-[11px] text-[15px] font-medium text-ink-warm"
                style={enterDelay(280 + i * STAGGER_MS)}
              >
                <span
                  aria-hidden="true"
                  className="w-[22px] text-center text-base"
                >
                  {badge.icon}
                </span>
                {badge.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-w-[300px] flex-[1_1_380px]">
          <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[20px]">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 480px"
              className="object-cover"
            />
          </div>

          {/* Floating proof card from the design. The photo itself is left
              un-animated — it's the LCP element, and fading it in would delay
              when the browser considers it painted. */}
          <div
            className="enter pointer-events-none absolute right-0 bottom-[22px] flex items-center gap-3 rounded-[14px] border border-line bg-surface px-[17px] py-[13px] shadow-[0_12px_32px_rgba(15,36,23,0.12)] md:-right-2.5"
            style={enterDelay(520)}
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-[15px] font-bold text-brand-500"
            >
              ✓
            </span>
            <span>
              <span className="block text-[13.5px] font-bold text-brand-900">
                Yard cleared &amp; gate latched
              </span>
              <span className="block text-xs text-ink-soft">
                Video proof sent · 2:14 PM
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
