// `nuxt-og-image` caps an encoded URL segment at 200 characters.
// Component name, prop keys, and percent-encoding take ~50 chars, leaving
// ~150 chars for title and description combined.
const OG_TOTAL_BUDGET = 150;
const OG_TITLE_MAX = 60;
const OG_HEADLINE_MAX = 40;

/**
 * Truncates `text` to at most `maxLen` Unicode code points (avoiding split
 * surrogate pairs on emoji), preferring a word boundary and appending `…`.
 */
function truncateOnBoundary(text: string, maxLen: number): string {
  const chars = Array.from(text);
  if (chars.length <= maxLen) {
    return text;
  }
  const slice = chars.slice(0, Math.max(1, maxLen - 1)).join('');
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(slice.length * 0.6)
    ? slice.slice(0, lastSpace)
    : slice;
  return `${cut.replace(/[\s,.;:!?-]+$/, '')}…`;
}

/**
 * Trims a page title to fit cleanly within the OG image canvas and URL budget.
 */
export function formatOgTitle(title: string | undefined): string | undefined {
  const trimmed = title?.trim();
  if (!trimmed) {
    return undefined;
  }
  return truncateOnBoundary(trimmed, OG_TITLE_MAX);
}

/**
 * Trims a section headline / eyebrow label for the OG image.
 */
export function formatOgHeadline(headline: string | undefined): string | undefined {
  const trimmed = headline?.trim();
  if (!trimmed) {
    return undefined;
  }
  return truncateOnBoundary(trimmed, OG_HEADLINE_MAX);
}

/**
 * Trims a page description to stay within the OG image budget after accounting
 * for the title length, preferring the last ASCII (`.`) or CJK (`。`) sentence
 * boundary before falling back to a word boundary with `…`.
 */
export function formatOgDescription(
  title: string | undefined,
  description: string | undefined,
): string | undefined {
  const trimmed = description?.trim();
  if (!trimmed) {
    return undefined;
  }

  const titleLen = Math.min(Array.from(title?.trim() ?? '').length, OG_TITLE_MAX);
  const maxLen = OG_TOTAL_BUDGET - titleLen;
  if (maxLen <= 0) {
    return undefined;
  }

  const chars = Array.from(trimmed);
  if (chars.length <= maxLen) {
    return trimmed;
  }

  const truncated = chars.slice(0, maxLen).join('');
  const lastPeriod = Math.max(truncated.lastIndexOf('.'), truncated.lastIndexOf('。'));
  if (lastPeriod > 0) {
    return truncated.slice(0, lastPeriod + 1);
  }

  return truncateOnBoundary(trimmed, maxLen);
}
