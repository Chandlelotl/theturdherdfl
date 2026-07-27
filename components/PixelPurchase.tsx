"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Fires Purchase once on /thank-you (docs/05-seo-analytics.md).
 *
 * No `value` is sent: add-ons and quantities vary per checkout and the real
 * amount is only known to Stripe. Meta optimizes on the conversion event
 * alone, which is what this campaign needs.
 */
export default function PixelPurchase() {
  useEffect(() => {
    track("Purchase", { currency: "USD" });
  }, []);

  return null;
}
