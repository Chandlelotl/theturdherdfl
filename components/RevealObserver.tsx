"use client";

import { useEffect } from "react";

/**
 * Drives every `.reveal` on the page from a single IntersectionObserver, so
 * sections stay server components and the whole system costs one small effect
 * rather than a client component per animated element.
 *
 * Elements unobserve once shown — reveals play once, they don't re-trigger on
 * scroll-back.
 */
export default function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (els.length === 0) return;

    // We're alive, so cancel the CSS failsafe that would otherwise reveal
    // everything on a timer (see .reveal-active in globals.css).
    const root = document.documentElement;
    root.classList.add("reveal-active");

    // Very old browsers, or anyone who'd rather not have the motion: show
    // everything immediately instead of leaving it hidden.
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    )?.matches;
    if (!("IntersectionObserver" in window) || reduced) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      // Fire a little before the element is fully in view, so the motion has
      // finished by the time it reaches comfortable reading position.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
