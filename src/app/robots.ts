import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // NEXT_PUBLIC_NOINDEX=1 sur les environnements de prévisualisation / démonstration.
  if (process.env.NEXT_PUBLIC_NOINDEX === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/recherche", "/design"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
