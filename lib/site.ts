/**
 * Business facts used across sections. Also feeds the LocalBusiness JSON-LD
 * in Phase 3 (docs/05-seo-analytics.md).
 */

export const BUSINESS_NAME = "The Turd Herd";

/** Production domain, client-confirmed (docs/06-deployment-qa.md). */
export const SITE_URL = "https://theturdherdfl.com";

export const PHONE_DISPLAY = "+1 (407) 534-9484";
export const PHONE_HREF = "tel:+14075349484";
/** Schema.org `telephone` format (docs/05-seo-analytics.md). */
export const PHONE_SCHEMA = "+1-407-534-9484";

export const HOURS = "Sat–Sun, 7am–7pm";

/** Footer blurb, from the approved design. */
export const TAGLINE =
  "Eco-friendly dog poop removal and yard sanitation, serving Orlando, FL.";

/** Domain shown as text in the footer (client-confirmed). */
export const SITE_DOMAIN = "TheTurdHerdFL.com";

/** Hero photography from the design. Swap for the client's own before launch. */
export const heroImage = {
  src: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1400&auto=format&fit=crop",
  alt: "Two dogs sitting together on a clean green lawn",
  credit: "Photo by Alvan Nee on Unsplash",
};

export const whyUsImage = {
  src: "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=1200&auto=format&fit=crop",
  alt: "Close-up portrait of a happy golden retriever",
  credit: "Photo by Berkay Gumustekin on Unsplash",
};

/** docs/02-page-spec.md §5 */
export const serviceAreas = [
  { area: "Oviedo", zips: ["32765", "32762", "32766"] },
  { area: "Lake Mary", zips: ["32746", "32795"] },
  { area: "Dr. Phillips", zips: ["32819", "32836"] },
  { area: "Sanford", zips: ["32771", "32773", "32772"] },
  { area: "East Orlando", zips: ["32826"] },
  { area: "Semoran", zips: ["32807", "32822", "32812"] },
  { area: "Winter Park", zips: ["32789", "32792"] },
] as const;

/** Flat ZIP list for the JSON-LD `areaServed` array. */
export const serviceZips = serviceAreas.flatMap((a) => a.zips);

/** Client is still sourcing the profile URLs — icons render inert until then. */
export const socials = [
  { name: "Facebook", href: null },
  { name: "Instagram", href: null },
] as const;
