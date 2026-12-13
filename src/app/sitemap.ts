import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Bump this whenever page content actually changes. Do not set it to build time,
// or crawlers learn to ignore lastModified.
const LAST_MODIFIED = new Date("2026-12-13T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = LAST_MODIFIED;

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteUrl("/og-image.png"), absoluteUrl("/profile.png")],
    },
    {
      url: absoluteUrl("/resume"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/publications/research"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/publications/research-dba"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/publications/ebook"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/support"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
