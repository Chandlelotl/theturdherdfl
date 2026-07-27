"use client";

import { useEffect, useState } from "react";
import CheckoutLink from "@/components/CheckoutLink";
import { plans, trialUrl } from "@/lib/plans";

/**
 * docs/02-page-spec.md §6 — mobile only (CLAUDE.md rule 7), revealed once the
 * hero leaves the viewport. The design shows this at every width and triggers
 * on a hard-coded scroll offset; we keep our IntersectionObserver + `md:hidden`
 * and take the design's styling.
 *
 * Fixed overlay, so it causes no layout shift.
 */
export default function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-60 flex items-center justify-center gap-3.5 border-t border-line bg-surface/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-[12px] transition-transform duration-[var(--motion-base)] ease-[var(--ease-brand)] md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <p className="text-sm font-semibold whitespace-nowrap text-brand-900">
        First sweep just <span className="font-bold text-brand-500">$10</span>
      </p>
      <CheckoutLink
        href={trialUrl}
        planName={plans.trial.name}
        /* `th-pulse` owns transform here, so no `press` — a running animation
           beats a transition on the same property. */
        className="th-pulse inline-flex min-h-[48px] items-center justify-center rounded-[11px] bg-accent px-6 text-[15px] font-bold whitespace-nowrap text-accent-ink transition-[filter] duration-[var(--motion-fast)] ease-[var(--ease-ui)] hover:brightness-105"
      >
        Claim Trial Sweep
      </CheckoutLink>
    </div>
  );
}
