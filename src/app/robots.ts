import type { MetadataRoute } from "next";
import { storeConfig } from "@/config/store.config";

export default function robots(): MetadataRoute.Robots {
  const base = storeConfig.url;
  // Crawlers de busca e de IA explicitamente liberados
  const bots = [
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "Google-Extended",
    "PerplexityBot",
    "ClaudeBot",
    "anthropic-ai",
    "CCBot",
  ];
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/checkout", "/busca"],
      },
      ...bots.map((bot) => ({ userAgent: bot, allow: "/" })),
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
