import { stagger } from "@/lib/motion";
import { PHONE_HREF, serviceAreas } from "@/lib/site";

/**
 * docs/02-page-spec.md §5. The approved design has no service-area section,
 * so this is built from the design's own vocabulary — eyebrow + display
 * heading, card border/radius from the pricing cards, pill treatment from the
 * hero proof card.
 */
export default function ServiceAreas() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="scroll-mt-[70px] bg-surface"
    >
      <div className="mx-auto max-w-[1140px] px-6 py-[88px]">
        <div className="reveal mb-[52px] max-w-[560px]">
          <p className="mb-3 text-[13px] font-semibold tracking-[0.1em] text-brand-500 uppercase">
            Service area
          </p>
          <h2
            id="areas-heading"
            className="font-display text-[clamp(30px,4vw,42px)] font-extrabold tracking-[-0.025em] text-brand-900"
          >
            Proudly serving Central Florida
          </h2>
        </div>

        <dl className="grid gap-5 sm:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
          {serviceAreas.map(({ area, zips }, i) => (
            <div
              key={area}
              className="reveal card-lift rounded-[18px] border border-line-card bg-surface p-6 hover:border-brand-200 hover:shadow-[0_10px_28px_rgba(15,36,23,0.07)]"
              style={stagger(i)}
            >
              <dt className="font-display text-[17.5px] font-bold text-brand-900">
                {area}
              </dt>
              <dd className="mt-3.5 flex flex-wrap gap-2">
                {zips.map((zip) => (
                  <span
                    key={zip}
                    className="rounded-lg bg-brand-50 px-2.5 py-1.5 text-[13.5px] font-semibold text-brand-700"
                  >
                    {zip}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <p className="reveal mt-8 text-[15.5px] text-ink-muted">
          Don&apos;t see your area?{" "}
          <a
            href={PHONE_HREF}
            className="press inline-flex min-h-[44px] items-center font-semibold text-brand-500 underline underline-offset-4 hover:text-brand-600"
          >
            Call us
          </a>{" "}
          — more neighborhoods added on request.
        </p>
      </div>
    </section>
  );
}
