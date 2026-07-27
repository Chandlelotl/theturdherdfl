import { plans } from "@/lib/plans";
import { BUSINESS_NAME, PHONE_SCHEMA, SITE_URL, serviceZips } from "@/lib/site";

// LocalBusiness schema for `/` (docs/05-seo-analytics.md).
const schema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS_NAME,
  description:
    "Eco-friendly dog poop removal in Orlando, FL. Vet-grade yard sanitizing, gate-lock video confirmation, and instant 60-second online booking.",
  url: SITE_URL,
  telephone: PHONE_SCHEMA,
  image: `${SITE_URL}/opengraph-image`,
  priceRange: `$${plans.basic.price.weekly}–$${plans.vip.price.weekly} per visit`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Orlando",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: serviceZips.map((postalCode) => ({
    "@type": "PostalCodeSpecification",
    postalCode,
    addressCountry: "US",
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "07:00",
      closes: "19:00",
    },
  ],
};

export default function LocalBusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      // Values are our own constants, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
