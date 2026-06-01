import { getAllModules } from "@/lib/mdx";
import { getClaudeLearnLessons } from "@/lib/claude-learn";
import type { MetadataRoute } from "next";
import { statSync } from "node:fs";
import path from "node:path";

function getModuleLastModified(category: string, slug: string): Date {
  try {
    const filePath = path.join(
      process.cwd(),
      "content",
      category,
      `${slug}.mdx`,
    );
    const stat = statSync(filePath);
    return new Date(stat.mtime);
  } catch {
    return new Date();
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://learn-prompting-id.netlify.app";
  const modules = getAllModules();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    "",
    "/fundamentals",
    "/token-optimization",
    "/advanced",
    "/templates",
    "/claude-learn",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
    lastModified: now,
  }));

  const moduleEntries: MetadataRoute.Sitemap = modules.map((m) => {
    const parts = m.slug.split("/");
    const slug = parts[parts.length - 1] ?? m.slug;
    return {
      url: `${baseUrl}/${m.category}/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      lastModified: getModuleLastModified(m.category, slug),
    };
  });

  const claudeLearnEntries: MetadataRoute.Sitemap = getClaudeLearnLessons().map((lesson) => ({
    url: `${baseUrl}/claude-learn/${lesson.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    lastModified: getModuleLastModified("claude-learn", lesson.slug),
  }));

  return [...staticEntries, ...moduleEntries, ...claudeLearnEntries];
}
