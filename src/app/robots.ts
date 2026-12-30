import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";

/** Named so that a later blanket block does not shut AI search out by accident. */
const AI_USER_AGENTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      // A named group replaces the "*" group for that crawler, so repeat the rule.
      { userAgent: AI_USER_AGENTS, allow: "/", disallow: "/api/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
