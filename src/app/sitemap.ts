import type { MetadataRoute } from "next";
import { getAllModules } from "@/lib/mdx";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://learnprompting.id";
  const modules = getAllModules();

  const staticEntries: MetadataRoute.Sitemap = [
    "",
    "/fundamentals",
    "/token-optimization",
    "/advanced",
    "/templates",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const moduleEntries: MetadataRoute.Sitemap = modules.map((m) => {
    const parts = m.slug.split("/");
    const slug = parts[parts.length - 1] ?? m.slug;
    return {
      url: `${baseUrl}/${m.category}/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    };
  });

  return [...staticEntries, ...moduleEntries];
}
