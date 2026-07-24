import { getAllModules, getModuleBySlug } from "@/lib/mdx";
import type { ClaudeLearnLesson } from "@/lib/claude-learn.types";
export type { ClaudeLearnLesson } from "@/lib/claude-learn.types";

/**
 * Returns all Learn Claude lessons sorted by order.
 */
export function getClaudeLearnLessons(): ClaudeLearnLesson[] {
  return getAllModules()
    .filter((m) => m.category === "claude-learn")
    .filter((m) => m.level && m.time && m.tags && m.format && m.summary && m.cta)
    .map((m) => ({
      ...m,
      level: m.level!,
      time: m.time!,
      tags: m.tags!,
      format: m.format!,
      summary: m.summary!,
      cta: m.cta!,
    }))
    .sort((a, b) => a.order - b.order);
}

/**
 * Returns a single Learn Claude lesson by slug.
 */
export function getClaudeLessonBySlug(slug: string): ClaudeLearnLesson | undefined {
  const lessonData = getModuleBySlug("claude-learn", slug);

  if (!lessonData || !lessonData.level || !lessonData.time || !lessonData.tags || !lessonData.format || !lessonData.summary || !lessonData.cta) {
    return undefined;
  }

  return {
    ...lessonData,
    level: lessonData.level,
    time: lessonData.time,
    tags: lessonData.tags,
    format: lessonData.format,
    summary: lessonData.summary,
    cta: lessonData.cta,
  };
}
