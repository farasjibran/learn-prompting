const APPROXIMATE_CHARS_PER_TOKEN = 4;

/**
 * Estimates token count from plain text length.
 * @param text - Text to estimate.
 * @returns Approximate token count.
 */
export function estimateTokenCount(text: string): number {
  const normalizedLength = text.trim().length;

  if (normalizedLength === 0) {
    return 0;
  }

  return Math.ceil(normalizedLength / APPROXIMATE_CHARS_PER_TOKEN);
}
