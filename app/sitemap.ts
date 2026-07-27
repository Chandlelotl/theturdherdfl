import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// `/` only — /thank-you is noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "monthly", priority: 1 }];
}
