import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { BlogPost, BlogPostFrontmatter } from "@/lib/types";

export const CONTENT_BLOG_DIRECTORY = path.join(
  process.cwd(),
  "content",
  "blog",
);

const FRONTMATTER_PATTERN = /^---\n([\s\S]*?)\n---\n?/;

interface ParsedBlogMdxFile {
  readonly frontmatter: BlogPostFrontmatter;
  readonly content: string;
}

/**
 * Returns every blog post sorted by newest publish date first.
 * @returns Ordered blog posts without rendering side effects.
 */
export function getAllBlogPosts(): BlogPost[] {
  if (!existsSync(CONTENT_BLOG_DIRECTORY)) {
    return [];
  }

  return readdirSync(CONTENT_BLOG_DIRECTORY)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => fileName.replace(/\.mdx$/, ""))
    .map((slug) => readBlogPostFile(getBlogPostFilePath(slug), slug))
    .sort((first, second) => second.date.localeCompare(first.date));
}

/**
 * Reads a single blog post by slug.
 * @param slug - Blog post slug without `.mdx`.
 * @returns Blog post data or undefined when missing.
 */
export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const filePath = getBlogPostFilePath(slug);

  if (!existsSync(filePath)) {
    return undefined;
  }

  return readBlogPostFile(filePath, slug);
}

/**
 * Returns all unique blog tags sorted alphabetically.
 * @returns Unique tags across every blog post.
 */
export function getBlogTags(): string[] {
  return Array.from(
    new Set(getAllBlogPosts().flatMap((post) => post.tags)),
  ).sort((first, second) => first.localeCompare(second));
}

/**
 * Returns blog posts containing a tag.
 * @param tag - Tag to filter by.
 * @returns Newest-first posts matching the tag.
 */
export function getPostsByTag(tag: string): BlogPost[] {
  return getAllBlogPosts().filter((post) => post.tags.includes(tag));
}

function readBlogPostFile(filePath: string, slug: string): BlogPost {
  const source = readFileSync(filePath, "utf8");
  const { frontmatter, content } = parseMdxFile(source);

  return {
    ...frontmatter,
    id: slug,
    slug,
    content,
  };
}

function parseMdxFile(source: string): ParsedBlogMdxFile {
  const match = source.match(FRONTMATTER_PATTERN);

  if (match === null) {
    throw new Error("Blog MDX file must start with frontmatter.");
  }

  const frontmatter = parseFrontmatter(match[1] ?? "");
  const content = source.slice(match[0].length).trim();

  return { frontmatter, content };
}

function parseFrontmatter(rawFrontmatter: string): BlogPostFrontmatter {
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

  return {
    title: requireString(entries.title, "title"),
    description: requireString(entries.description, "description"),
    date: requireIsoDateString(entries.date, "date"),
    tags: parseStringArray(entries.tags ?? "[]"),
    author: requireString(entries.author, "author"),
    readingTime: requireNumber(entries.readingTime, "readingTime"),
    coverImage: getOptionalString(entries.coverImage),
  };
}

function getBlogPostFilePath(slug: string): string {
  return path.join(CONTENT_BLOG_DIRECTORY, `${slug}.mdx`);
}

function requireString(value: string | undefined, fieldName: string): string {
  const normalizedValue = removeWrappingQuotes(value ?? "").trim();

  if (normalizedValue.length === 0) {
    throw new Error(`Missing blog frontmatter field: ${fieldName}`);
  }

  return normalizedValue;
}

function getOptionalString(value: string | undefined): string | undefined {
  const normalizedValue = removeWrappingQuotes(value ?? "").trim();

  if (normalizedValue.length === 0) {
    return undefined;
  }

  return normalizedValue;
}

function requireIsoDateString(
  value: string | undefined,
  fieldName: string,
): string {
  const dateValue = requireString(value, fieldName);
  const isIsoDate = /^\d{4}-\d{2}-\d{2}$/.test(dateValue);

  if (!isIsoDate || Number.isNaN(Date.parse(dateValue))) {
    throw new Error(`Invalid ISO date frontmatter field: ${fieldName}`);
  }

  return dateValue;
}

function requireNumber(value: string | undefined, fieldName: string): number {
  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) {
    throw new Error(`Invalid numeric blog frontmatter field: ${fieldName}`);
  }

  return numericValue;
}

function parseStringArray(value: string): string[] {
  const trimmedValue = value.trim();

  if (trimmedValue === "[]") {
    return [];
  }

  if (!trimmedValue.startsWith("[") || !trimmedValue.endsWith("]")) {
    throw new Error("tags must be an inline YAML string array.");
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
