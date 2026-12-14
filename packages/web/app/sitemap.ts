// SPDX-License-Identifier: MIT

import type { MetadataRoute } from "next";
import { CONTENT_UPDATED, GUIDES_UPDATED, HOME_UPDATED, PRICING_UPDATED } from "../lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://icpfinder.dev";
  const day = (iso: string) => new Date(`${iso}T00:00:00Z`);
  const updated = day(CONTENT_UPDATED);
  // /find and /roadmap have no single copy date, so they carry no lastmod rather than a build-time one.
  return [
    { url: `${base}/`, lastModified: day(HOME_UPDATED), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/find`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/roadmap`, changeFrequency: "weekly", priority: 0.6 },
    {
      url: `${base}/guides/find-your-icp`,
      lastModified: day(GUIDES_UPDATED),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/guides/icp-vs-buyer-persona`,
      lastModified: day(GUIDES_UPDATED),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/alternatives`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${base}/faq`, lastModified: updated, changeFrequency: "monthly", priority: 0.7 },
    {
      url: `${base}/pricing`,
      lastModified: day(PRICING_UPDATED),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${base}/llms.txt`, lastModified: updated, changeFrequency: "monthly", priority: 0.3 },
  ];
}
