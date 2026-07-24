export const MODULE_CATEGORIES = [
  "fundamentals",
  "token-optimization",
  "advanced",
  "practical-applications",
  "integration",
  "claude-learn",
] as const;

export type ModuleCategory = (typeof MODULE_CATEGORIES)[number];

export interface ModuleFrontmatter {
  readonly title: string;
  readonly description: string;
  readonly category: ModuleCategory;
  readonly order: number;
  readonly readingTime: number;
  readonly relatedModules: readonly string[];
  // Learn Claude specific fields (optional for backward compatibility)
  readonly level?: string;
  readonly time?: string;
  readonly tags?: readonly string[];
  readonly format?: string;
  readonly summary?: string;
  readonly cta?: string;
}

export interface Module extends ModuleFrontmatter {
  readonly id: string;
  readonly slug: string;
  readonly content: string;
}

export interface BlogPostFrontmatter {
  readonly title: string;
  readonly description: string;
  readonly date: string;
  readonly tags: readonly string[];
  readonly author: string;
  readonly readingTime: number;
  readonly coverImage?: string;
}

export interface BlogPost extends BlogPostFrontmatter {
  readonly id: string;
  readonly slug: string;
  readonly content: string;
}

export interface TableOfContentsItem {
  readonly id: string;
  readonly text: string;
  readonly level: 2 | 3;
}
