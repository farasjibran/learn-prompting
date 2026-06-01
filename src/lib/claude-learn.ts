import { getAllModules, getModuleBySlug } from "@/lib/mdx";
import { LEARNING_PATHS } from "@/lib/claude-learn.types";
import type { ClaudeLearnLesson, LearningPath } from "@/lib/claude-learn.types";
export { LEARNING_PATHS } from "@/lib/claude-learn.types";
export type { ClaudeLearnLesson, LearningPath } from "@/lib/claude-learn.types";

/**
 * Available filter options.
 */
export interface FilterOptions {
  readonly level?: string;
  readonly topic?: string;
  readonly format?: string;
}

/**
 * Returns all Claude Learn lessons sorted by order.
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
 * Returns a single Claude Learn lesson by slug.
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

/**
 * Returns lessons filtered by the given options.
 */
export function filterClaudeLessons(filters: FilterOptions): ClaudeLearnLesson[] {
  let lessons = getClaudeLearnLessons();

  if (filters.level) {
    lessons = lessons.filter((l) => l.level === filters.level);
  }

  if (filters.topic) {
    lessons = lessons.filter((l) =>
      l.tags.some((tag) => tag.toLowerCase().includes(filters.topic!.toLowerCase())),
    );
  }

  if (filters.format) {
    lessons = lessons.filter((l) => l.format === filters.format);
  }

  return lessons;
}

/**
 * Returns all unique filter values for UI.
 */
export function getFilterOptions(): {
  readonly levels: readonly string[];
  readonly formats: readonly string[];
  readonly topics: readonly string[];
} {
  const lessons = getClaudeLearnLessons();

  const levels = [...new Set(lessons.map((l) => l.level))].sort();
  const formats = [...new Set(lessons.map((l) => l.format))].sort();
  const topics = [...new Set(lessons.flatMap((l) => l.tags))].sort();

  return { levels, formats, topics };
}

/**
 * Returns the learning path that contains a given lesson.
 */
export function getLearningPathForLesson(slug: string): LearningPath | undefined {
  return LEARNING_PATHS.find((path) => path.lessonSlugs.includes(slug));
}

/**
 * Returns lessons within the same learning path that come before/after the given lesson.
 */
export function getPathNavigation(slug: string): {
  readonly path?: LearningPath;
  readonly previousSlug?: string;
  readonly nextSlug?: string;
} {
  const path = getLearningPathForLesson(slug);

  if (!path) {
    return {};
  }

  const index = path.lessonSlugs.indexOf(slug);

  return {
    path,
    previousSlug: index > 0 ? path.lessonSlugs[index - 1] : undefined,
    nextSlug: index < path.lessonSlugs.length - 1 ? path.lessonSlugs[index + 1] : undefined,
  };
}
