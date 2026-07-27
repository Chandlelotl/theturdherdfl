import { stagger } from "@/lib/motion";

// docs/02-page-spec.md §2 — step copy verbatim; layout from the design.
const steps = [
  {
    title: "Book in 60 Seconds",
    body: "Pick your subscription tier and lock in your schedule online.",
  },
  {
    title: "We Scoop & Sanitize",
    body: "Our team clears the waste, applies pet-safe deodorizing spray, and disinfects equipment between yards.",
  },
  {
    title: "Peace of Mind",
    body: "Get an instant text with video proof confirming your yard is spotless and your gate is latched.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      aria-labelledby="how-heading"
      className="mx-auto max-w-[1140px] scroll-mt-[70px] px-6 py-[88px]"
    >
      <div className="reveal mb-[52px] max-w-[560px]">
        <p className="mb-3 text-[13px] font-semibold tracking-[0.1em] text-brand-500 uppercase">
          How it works
        </p>
        <h2
          id="how-heading"
          className="font-display text-[clamp(30px,4vw,42px)] font-extrabold tracking-[-0.025em] text-brand-900"
        >
          Three simple steps
        </h2>
      </div>

      <ol className="grid gap-10 sm:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="reveal border-t-2 border-brand-700 pt-6"
            style={stagger(i)}
          >
            <p className="mb-3 font-display text-[15px] font-bold text-brand-500">
              Step {i + 1}
            </p>
            <h3 className="mb-2.5 font-display text-[21px] font-bold text-brand-900">
              {step.title}
            </h3>
            <p className="text-[15.5px] leading-[1.65] text-ink-muted">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
