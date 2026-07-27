/**
 * Meta Pixel wiring (docs/05-seo-analytics.md). Traffic source is IG/FB ads,
 * so the Pixel is the only analytics we load.
 *
 * The Pixel ID is public config, not a secret — it ships in the client bundle
 * by design. Swap the placeholder below for the real ID once the client sends
 * it (docs/07-client-questions.md Q4); until then the snippet is not injected
 * at all, so there are no failing requests in dev or on the preview build.
 */

export const META_PIXEL_ID = "PLACEHOLDER_PIXEL_ID";

/** Nothing is injected until a real numeric Pixel ID is set above. */
export const pixelEnabled = /^\d+$/.test(META_PIXEL_ID);

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type PixelEvent = "InitiateCheckout" | "Purchase" | "ViewContent";

/**
 * Safe no-op when the Pixel is disabled or hasn't loaded yet, so CTAs never
 * throw and never block navigation to Stripe.
 */
export function track(
  event: PixelEvent,
  params?: Record<string, string | number>,
): void {
  if (typeof window === "undefined") return;
  window.fbq?.("track", event, params);
}
