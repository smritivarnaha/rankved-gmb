import type { MetadataRoute } from "next";

function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || "https://rankved-gmb.vercel.app";
  if (raw.includes("localhost")) return "https://rankved-gmb.vercel.app";
  return raw.replace(/\/+$/, "");
}

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/login",
          "/features",
          "/blog",
          "/blog/",
          "/guides",
          "/pricing",
          "/compare",
          "/compare/",
          "/about",
          "/contact",
          "/privacy-policy",
          "/terms-of-service",
          "/showcase/",
        ],
        disallow: [
          "/api/",
          "/dashboard",
          "/profiles",
          "/reviews",
          "/settings",
          "/admin",
          "/team",
          "/whatsapp",
          "/smm",
          "/posts",
          "/calendar",
          "/performance",
          "/command-center",
          "/rank-tracker",
          "/api-keys",
          "/prompts",
          "/approve/",
        ],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
