import type { CSSProperties } from "react";

/**
 * Helpers for the motion system defined in app/globals.css.
 *
 * Grouped items (step cards, pricing tiers, ZIP cards) reveal one after another
 * on a single shared step so every group on the page reads at the same tempo.
 */

/** Delay between siblings in a staggered group. */
export const STAGGER_MS = 70;

/** Scroll-triggered reveal delay for item `index` of a group. */
export function stagger(index: number): CSSProperties {
  return { "--reveal-delay": `${index * STAGGER_MS}ms` } as CSSProperties;
}

/** On-load entrance delay, for above-the-fold content that can't wait for an observer. */
export function enterDelay(ms: number): CSSProperties {
  return { "--enter-delay": `${ms}ms` } as CSSProperties;
}
