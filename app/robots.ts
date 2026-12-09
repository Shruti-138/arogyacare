import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/dashboard",
        "/appointments",
        "/prescriptions",
        "/lab",
        "/lab-reports",
        "/lab-report",
        "/receipts",
        "/receipt",
        "/favorites",
        "/account",
        "/availability",
        "/profile",
        "/my-enquiries",
        "/enquiries",
        "/schedule",
        "/api",
      ],
    },
    sitemap: base + "/sitemap.xml",
  };
}
