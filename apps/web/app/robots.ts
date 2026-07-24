import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "~/home/meetora/site";

const DISALLOW = [
  "/api",
  "/api/",
  "/sandbox",
  "/settings",
  "/event-types",
  "/bookings",
  "/availability",
  "/apps",
  "/auth/logout",
  "/auth/setup",
  "/onboarding",
  "/getting-started",
];

const AI_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/logo", "/api/social/og/"],
        disallow: DISALLOW,
      },
      ...AI_BOTS.map((userAgent) => ({
        userAgent,
        allow: ["/", "/api/logo", "/api/social/og/"],
        disallow: ["/api/", "/settings", "/event-types", "/bookings", "/availability"],
      })),
    ],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
