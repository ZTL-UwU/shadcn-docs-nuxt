// `nuxt-og-image` caps an encoded URL segment at 200 characters.
// Component name, prop keys, and percent-encoding take ~50 chars, leaving
// ~150 chars for title and description combined.
const OG_TOTAL_BUDGET = 150;
const OG_TITLE_MAX = 60;
const OG_HEADLINE_MAX = 40;

/**
 * Trims a page title to fit cleanly within the OG image canvas and URL budget.
 */
export function formatOgTitle(title: string | undefined): string | undefined {
  const trimmed = title?.trim();
  if (!trimmed) {
    return undefined;
  }
  return trimmed.length > OG_TITLE_MAX ? trimmed.slice(0, OG_TITLE_MAX) : trimmed;
}

/**
 * Trims a section headline / eyebrow label for the OG image.
 */
export function formatOgHeadline(headline: string | undefined): string | undefined {
  const trimmed = headline?.trim();
  if (!trimmed) {
    return undefined;
  }
  return trimmed.length > OG_HEADLINE_MAX ? trimmed.slice(0, OG_HEADLINE_MAX) : trimmed;
}

/**
 * Trims a page description to stay within the OG image budget after accounting
 * for the title length, preferring the last ASCII (`.`) or CJK (`。`) sentence
 * boundary when truncation is needed.
 */
export function formatOgDescription(
  title: string | undefined,
  description: string | undefined,
): string | undefined {
  const trimmed = description?.trim();
  if (!trimmed) {
    return undefined;
  }

  const titleLen = Math.min(title?.trim().length ?? 0, OG_TITLE_MAX);
  const maxLen = OG_TOTAL_BUDGET - titleLen;
  if (maxLen <= 0) {
    return undefined;
  }

  if (trimmed.length <= maxLen) {
    return trimmed;
  }

  const truncated = trimmed.slice(0, maxLen);
  const lastPeriod = Math.max(truncated.lastIndexOf('.'), truncated.lastIndexOf('。'));
  return lastPeriod > 0 ? truncated.slice(0, lastPeriod + 1) : truncated;
}
