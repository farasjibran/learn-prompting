/**
 * Claude Learn types and constants — no node:fs dependency.
 * Safe to import from client components.
 */

/**
 * Claude Learn lesson with extended metadata.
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

/**
 * Learning path definition.
 */
export interface LearningPath {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly lessonSlugs: readonly string[];
  readonly level: string;
}

/**
 * Learning paths for Claude Learn hub.
 */
export const LEARNING_PATHS: readonly LearningPath[] = [
  {
    id: "start-here",
    title: "Start Here",
    description: "Mulai dari sini jika Anda baru pertama kali menggunakan Claude.",
    icon: "🚀",
    lessonSlugs: ["01-claude-for-dummies", "02-claude-setup-basics"],
    level: "Beginner",
  },
  {
    id: "work-better",
    title: "Work Better",
    description: "Tingkatkan skill prompting dan optimalkan workflow harian Anda.",
    icon: "⚡",
    lessonSlugs: ["03-prompting-patterns", "04-claude-projects-cowork", "05-claude-skills"],
    level: "Intermediate",
  },
  {
    id: "build-better",
    title: "Build Better",
    description: "Integrasikan Claude ke aplikasi dan development workflow Anda.",
    icon: "🛠️",
    lessonSlugs: ["06-claude-code", "07-claude-api-basics"],
    level: "Advanced",
  },
  {
    id: "team-scale",
    title: "Team Scale",
    description: "Best practices untuk penggunaan Claude dalam tim dan organisasi.",
    icon: "👥",
    lessonSlugs: ["04-claude-projects-cowork", "08-advanced-best-practices"],
    level: "Advanced",
  },
];
