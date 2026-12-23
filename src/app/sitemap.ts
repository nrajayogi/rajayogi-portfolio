import type { MetadataRoute } from "next";
import { PORTFOLIO_PROJECTS } from "@/content/projects";

const BASE_URL = "https://rajayogi-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudyEntries = PORTFOLIO_PROJECTS.filter(
    (p) => p.featuredTier !== "archive"
  ).map((p) => ({
    url: `${BASE_URL}/work/${p.slug}`,
    lastModified: new Date(),
  }));

  return [
    { url: `${BASE_URL}/`, lastModified: new Date() },
    { url: `${BASE_URL}/work`, lastModified: new Date() },
    { url: `${BASE_URL}/ai-workspace`, lastModified: new Date() },
    { url: `${BASE_URL}/work/archive`, lastModified: new Date() },
    { url: `${BASE_URL}/about`, lastModified: new Date() },
    ...caseStudyEntries,
  ];
}
