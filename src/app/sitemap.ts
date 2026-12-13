import type { MetadataRoute } from "next";
import { tools } from "@/config/tools";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "", priority: 1.0 },
    { path: "image-tools", priority: 0.9 },
    { path: "about", priority: 0.5 },
    { path: "contact", priority: 0.5 },
    { path: "privacy-policy", priority: 0.3 },
    { path: "terms", priority: 0.3 },
    { path: "premium", priority: 0.6 },
  ];

  return [
    ...staticPages.map(({ path, priority }) => ({
      url: path ? `${siteConfig.url}/${path}` : siteConfig.url,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...tools.map((tool) => ({
      url: `${siteConfig.url}${tool.href}`,
      changeFrequency: "monthly" as const,
      priority: tool.status === "ready" ? 0.8 : 0.5,
    })),
  ];
}
