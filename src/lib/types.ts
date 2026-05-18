export const MODULE_CATEGORIES = [
  "fundamentals",
  "token-optimization",
  "advanced",
] as const;

export type ModuleCategory = (typeof MODULE_CATEGORIES)[number];

export interface ModuleFrontmatter {
  readonly title: string;
  readonly description: string;
  readonly category: ModuleCategory;
  readonly order: number;
  readonly readingTime: number;
  readonly relatedModules: readonly string[];
}

export interface Module extends ModuleFrontmatter {
  readonly id: string;
  readonly slug: string;
  readonly content: string;
}

export interface TableOfContentsItem {
  readonly id: string;
  readonly text: string;
  readonly level: 2 | 3;
}
