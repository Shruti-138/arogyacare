import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const PAGES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/doctors", priority: 0.9 },
  { path: "/hospitals", priority: 0.8 },
  { path: "/about", priority: 0.5 },
  { path: "/login", priority: 0.4 },
  { path: "/register", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: base + p.path,
    changeFrequency: "weekly",
    priority: p.priority,
  }));
}
