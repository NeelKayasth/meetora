import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "~/home/meetora/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-17");

  return [
    { url: SITE_ORIGIN, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_ORIGIN}/get`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_ORIGIN}/compare`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_ORIGIN}/privacy`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_ORIGIN}/signup`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_ORIGIN}/auth/login`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    {
      url: `${SITE_ORIGIN}/team/yatri-cloud`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];
}
