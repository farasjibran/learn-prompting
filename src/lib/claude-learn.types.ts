/**
 * Learn Claude types — no node:fs dependency.
 * Safe to import from client components.
 */

/**
 * Learn Claude lesson with extended metadata.
 */
export interface ClaudeLearnLesson {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly order: number;
  readonly readingTime: number;
  readonly relatedModules: readonly string[];
  readonly content: string;
  readonly level: string;
  readonly time: string;
  readonly tags: readonly string[];
  readonly format: string;
  readonly summary: string;
  readonly cta: string;
}
