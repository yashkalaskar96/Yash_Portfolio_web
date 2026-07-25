import type { MetadataRoute } from "next";

import { getContent } from "@/lib/content/store";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { site } = await getContent();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/admin"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
