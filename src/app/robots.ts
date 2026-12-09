import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/preview"],
      },
    ],
    sitemap: "https://rajayogi-portfolio.vercel.app/sitemap.xml",
  };
}
