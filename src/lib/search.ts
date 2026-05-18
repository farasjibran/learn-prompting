import Fuse from "fuse.js";

export interface SearchDocument {
  readonly title: string;
  readonly slug: string;
  readonly excerpt: string;
}

export interface SearchResult {
  readonly item: SearchDocument;
  readonly score: number;
}

const SEARCH_KEYS: (keyof SearchDocument)[] = [
  "title",
  "excerpt",
];

/**
 * Searches static content documents with Fuse.js.
 * @param documents - Indexed static content metadata.
 * @param query - User-entered search query.
 * @returns Ranked search results.
 */
export function searchDocuments(
  documents: readonly SearchDocument[],
  query: string,
): SearchResult[] {
  const normalizedQuery = query.trim();

  if (normalizedQuery.length === 0) {
    return [];
  }

  const fuse = new Fuse(documents, {
    includeScore: true,
    keys: SEARCH_KEYS,
    threshold: 0.35,
  });

  return fuse.search(normalizedQuery).map((result) => ({
    item: result.item,
    score: result.score ?? 0,
  }));
}
