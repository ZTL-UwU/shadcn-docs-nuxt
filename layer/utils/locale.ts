/**
 * Nuxt Content lowercases every generated path, so locale codes used in URLs
 * and collection prefixes must be lowercased while preserving the original
 * BCP 47 tag as `language`.
 */
export function normalizeLocale(code: string): string {
  return code.toLowerCase();
}

/**
 * Collection names must be valid identifiers, so hyphens become underscores.
 */
export function getLocaleKey(code: string): string {
  return normalizeLocale(code).replace(/-/g, '_');
}

/**
 * Locale JSON files keep their BCP 47 casing (e.g. `zh-CN.json`), so match
 * against the normalized locale code.
 */
export function findLocaleFile(code: string, fileNames: string[]): string | undefined {
  return fileNames.find(fileName => fileName.toLowerCase() === `${normalizeLocale(code)}.json`);
}

/**
 * Returns whether the given locale uses a URL prefix (`/<code/>`) under the
 * active `@nuxtjs/i18n` strategy. Defaults to `prefix_except_default`.
 */
export function localeUsesPrefix(code: string, defaultLocale?: string, strategy?: string): boolean {
  const effectiveStrategy = strategy || 'prefix_except_default';
  if (effectiveStrategy === 'no_prefix') {
    return false;
  }
  if (effectiveStrategy === 'prefix') {
    return true;
  }
  // `prefix_except_default` and `prefix_and_default`: default locale lives at `/`
  return normalizeLocale(code) !== normalizeLocale(defaultLocale || '');
}

/**
 * Lowercases an uppercase locale prefix in a path (e.g. `/zh-CN/foo` -> `/zh-cn/foo`).
 * For `prefix_except_default`, strips an explicit default-locale prefix if it was
 * written with uppercase casing (e.g. `/EN/foo` -> `/foo`).
 * Returns `undefined` when no redirect is needed.
 */
export function getLocaleRedirect(
  path: string,
  codes: string[],
  defaultLocale?: string,
  strategy?: string,
): string | undefined {
  const prefix = path.match(/^\/([^/?#]+)/)?.[1] || '';
  if (!prefix) {
    return undefined;
  }

  const code = normalizeLocale(prefix);
  if (prefix === code || !codes.includes(code)) {
    return undefined;
  }

  const rest = path.slice(prefix.length + 1);
  if (!localeUsesPrefix(code, defaultLocale, strategy)) {
    return rest || '/';
  }

  return `/${code}${rest}`;
}

const RTL_LOCALES = new Set(['ar', 'ckb', 'fa', 'he', 'ps', 'sd', 'ug', 'ur', 'yi']);

/**
 * Resolves text direction (`ltr` or `rtl`) from a locale code.
 */
export function getLocaleDir(code: string): 'ltr' | 'rtl' {
  const primary = normalizeLocale(code).split('-')[0] || 'en';
  return RTL_LOCALES.has(primary) ? 'rtl' : 'ltr';
}
