import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";

/*
 * Only the static marketing/tool pages go here — /b/[data] and /s/[data] are
 * excluded (see app/robots.ts) since they're per-recipient, near-duplicate,
 * and often carry a private message.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/create", priority: 0.9, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guides", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guides/flower-meanings", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guides/bouquet-care", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guides/gifting-occasions", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/quotes", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.4, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((r) => ({
    url: `${siteUrl}${r.path}`,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
