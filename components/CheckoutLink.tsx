"use client";

import type { ReactNode } from "react";
import { track } from "@/lib/analytics";

type Props = {
  href: string;
  /** Sent as the Pixel `content_name` so ad reporting can split by tier. */
  planName: string;
  className?: string;
  children: ReactNode;
};

/**
 * Every path to Stripe goes through here: a plain <a> to a Payment Link that
 * fires InitiateCheckout on the way out (docs/05-seo-analytics.md).
 * Tracking is fire-and-forget — the click is never delayed or intercepted.
 */
export default function CheckoutLink({
  href,
  planName,
  className,
  children,
}: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("InitiateCheckout", { content_name: planName })}
      className={className}
    >
      {children}
    </a>
  );
}
