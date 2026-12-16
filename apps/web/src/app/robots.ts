import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Private areas. Everything else is crawlable, for search engines and AI answer engines alike. */
const DISALLOW = ["/api/", "/dashboard", "/chat/", "/admin"];

/**
 * AI search, answer and training agents named explicitly. A crawler obeys the most specific
 * user-agent group that matches it, so without these lines each one falls back to `*` — which
 * already allows it. Naming them changes nothing about what is crawlable; it just states the
 * permission outright, including for the `-Extended` tokens that are opt-out controls rather
 * than crawlers and so are never covered by a wildcard group.
 */
const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Amazonbot",
  "DuckAssistBot",
  "cohere-ai",
  "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_AGENTS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
