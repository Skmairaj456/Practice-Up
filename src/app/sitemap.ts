import type { MetadataRoute } from "next";
import { siteUrl } from "@/site.config";

const routes = [
  { path: "/", priority: 1 },
  { path: "/features", priority: 0.9 },
  { path: "/pricing", priority: 0.7 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/whatsapp-policy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return routes.map((r) => ({
    url: new URL(r.path, base).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
