import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { MODULE_CATEGORIES } from "@/lib/types";
import type {
  Module,
  ModuleCategory,
  ModuleFrontmatter,
  TableOfContentsItem,
} from "@/lib/types";

const CONTENT_DIRECTORY = path.join(process.cwd(), "content");
const FRONTMATTER_PATTERN = /^---\n([\s\S]*?)\n---\n?/;
const HEADING_PATTERN = /^(##|###)\s+(.+)$/gm;

interface ParsedMdxFile {
  readonly frontmatter: ModuleFrontmatter;
  readonly content: string;
}

/**
 * Returns every MDX learning module sorted for navigation.
 * @returns Ordered module list without rendering side effects.
 */
export function getAllModules(): Module[] {
  return MODULE_CATEGORIES.flatMap((category) => getModulesByCategory(category))
    .sort((first, second) => {
      if (first.category === second.category) {
        return first.order - second.order;
      }

      return getCategoryIndex(first.category) - getCategoryIndex(second.category);
    });
}

/**
 * Reads a single module by category and slug.
 * @param category - Module category segment from the URL.
 * @param slug - Module slug without `.mdx`.
 * @returns Module data or undefined when missing/invalid.
 */
export function getModuleBySlug(
  category: string,
  slug: string,
): Module | undefined {
  if (!isModuleCategory(category)) {
    return undefined;
  }

  const filePath = getModuleFilePath(category, slug);

  if (!existsSync(filePath)) {
    return undefined;
  }

  return readModuleFile(filePath, category, slug);
}

/**
 * Extracts h2/h3 headings for the module table of contents.
 * @param content - Raw MDX body content.
 * @returns Ordered table of contents items.
 */
export function getTableOfContents(
  content: string,
): TableOfContentsItem[] {
  return Array.from(content.matchAll(HEADING_PATTERN)).map((match) => {
    const headingMarker = match[1] ?? "##";
    const headingText = stripMdxInlineSyntax(match[2] ?? "");

    return {
      id: slugifyHeading(headingText),
      text: headingText,
      level: headingMarker.length as 2 | 3,
    };
  });
}

/**
 * Generates stable anchor IDs from MDX heading text.
 * @param value - Heading text.
 * @returns URL-safe heading ID.
 */
export function slugifyHeading(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function getModulesByCategory(category: ModuleCategory): Module[] {
  const categoryDirectory = path.join(CONTENT_DIRECTORY, category);

  if (!existsSync(categoryDirectory)) {
    return [];
  }

  return readdirSync(categoryDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => fileName.replace(/\.mdx$/, ""))
    .map((slug) => readModuleFile(
      getModuleFilePath(category, slug),
      category,
      slug,
    ));
}

function readModuleFile(
  filePath: string,
  category: ModuleCategory,
  slug: string,
): Module {
  const source = readFileSync(filePath, "utf8");
  const { frontmatter, content } = parseMdxFile(source);

  return {
    ...frontmatter,
    id: `${category}/${slug}`,
    slug,
    content,
  };
}

function parseMdxFile(source: string): ParsedMdxFile {
  const match = source.match(FRONTMATTER_PATTERN);

  if (match === null) {
    throw new Error("MDX file must start with frontmatter.");
  }

  const frontmatter = parseFrontmatter(match[1] ?? "");
  const content = source.slice(match[0].length).trim();

  return { frontmatter, content };
}

function parseFrontmatter(rawFrontmatter: string): ModuleFrontmatter {
  const entries = rawFrontmatter.split("\n").reduce<Record<string, string>>(
    (accumulator, line) => {
      const separatorIndex = line.indexOf(":");

      if (separatorIndex === -1) {
        return accumulator;
      }

      const key = line.slice(0, separatorIndex).trim();
      const value = line.slice(separatorIndex + 1).trim();

      return { ...accumulator, [key]: value };
    },
    {},
  );

  const category = removeWrappingQuotes(entries.category ?? "");

  if (!isModuleCategory(category)) {
    throw new Error(`Invalid module category: ${category}`);
  }

  const baseFrontmatter: Omit<ModuleFrontmatter, "level" | "time" | "tags" | "format" | "summary" | "cta"> = {
    title: requireString(entries.title, "title"),
    description: requireString(entries.description, "description"),
    category,
    order: requireNumber(entries.order, "order"),
    readingTime: requireNumber(entries.readingTime, "readingTime"),
    relatedModules: parseStringArray(entries.relatedModules ?? "[]"),
  };

  // Parse optional Claude Learn specific fields
  const optionalFields: Record<string, unknown> = {};

  if (entries.level) {
    optionalFields.level = removeWrappingQuotes(entries.level);
  }
  if (entries.time) {
    optionalFields.time = removeWrappingQuotes(entries.time);
  }
  if (entries.tags) {
    optionalFields.tags = parseStringArray(entries.tags);
  }
  if (entries.format) {
    optionalFields.format = removeWrappingQuotes(entries.format);
  }
  if (entries.summary) {
    optionalFields.summary = removeWrappingQuotes(entries.summary);
  }
  if (entries.cta) {
    optionalFields.cta = removeWrappingQuotes(entries.cta);
  }

  return { ...baseFrontmatter, ...optionalFields } as ModuleFrontmatter;
}

function getModuleFilePath(category: ModuleCategory, slug: string): string {
  return path.join(CONTENT_DIRECTORY, category, `${slug}.mdx`);
}

function getCategoryIndex(category: ModuleCategory): number {
  return MODULE_CATEGORIES.indexOf(category);
}

function isModuleCategory(value: string): value is ModuleCategory {
  return MODULE_CATEGORIES.includes(value as ModuleCategory);
}

function requireString(value: string | undefined, fieldName: string): string {
  const normalizedValue = removeWrappingQuotes(value ?? "").trim();

  if (normalizedValue.length === 0) {
    throw new Error(`Missing frontmatter field: ${fieldName}`);
  }

  return normalizedValue;
}

function requireNumber(value: string | undefined, fieldName: string): number {
  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) {
    throw new Error(`Invalid numeric frontmatter field: ${fieldName}`);
  }

  return numericValue;
}

function parseStringArray(value: string): string[] {
  const trimmedValue = value.trim();

  if (trimmedValue === "[]") {
    return [];
  }

  if (!trimmedValue.startsWith("[") || !trimmedValue.endsWith("]")) {
    throw new Error("relatedModules must be an inline YAML string array.");
  }

  return trimmedValue
    .slice(1, -1)
    .split(",")
    .map((item) => removeWrappingQuotes(item.trim()))
    .filter((item) => item.length > 0);
}

function removeWrappingQuotes(value: string): string {
  return value.replace(/^["']|["']$/g, "");
}

function stripMdxInlineSyntax(value: string): string {
  return value
    .replace(/[`*_{}<>]/g, "")
    .trim();
}
