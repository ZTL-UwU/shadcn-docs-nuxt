export type I18nStrategy = 'prefix_except_default' | 'prefix' | 'prefix_and_default' | 'no_prefix';

export interface I18nLocaleObject {
  [key: string]: unknown;
  code: string;
  name?: string;
  language?: string;
  dir?: 'ltr' | 'rtl';
}

export type I18nLocaleInput = string | I18nLocaleObject;

export interface ShadcnDocsI18nOptions {
  locales?: I18nLocaleInput[];
  defaultLocale?: string;
  strategy?: I18nStrategy;
  bundle?: Record<string, unknown>;
}

export interface NormalizedLocaleEntry {
  [key: string]: unknown;
  code: string;
  name?: string;
  language: string;
  dir: 'ltr' | 'rtl';
}

export interface ResolvedI18nOptions {
  enabled: boolean;
  raw: ShadcnDocsI18nOptions | undefined;
  locales: NormalizedLocaleEntry[];
  codes: string[];
  defaultLocale: string | undefined;
  strategy: I18nStrategy;
}

export const DEFAULT_I18N_STRATEGY: I18nStrategy = 'prefix_except_default';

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
 * Finds the UI strings for a locale by its code, its BCP 47 `language`, then the base
 * language of either, so `zhcn` with `zh-CN` and plain `zh` both get `zh-CN.json`.
 */
export function findLocaleFile(locale: { code: string; language?: string }, fileNames: string[]): string | undefined {
  const tags = [locale.code, locale.language ?? ''].filter(Boolean).map(normalizeLocale);
  const find = (match: (name: string) => boolean) =>
    fileNames.find(fileName => match(fileName.toLowerCase().replace(/\.json$/, '')));

  for (const tag of tags) {
    const exact = find(name => name === tag);
    if (exact) {
      return exact;
    }
  }
  for (const tag of tags) {
    const base = tag.split('-')[0];
    const related = find(name => name === base) || find(name => name.split('-')[0] === base);
    if (related) {
      return related;
    }
  }
  return undefined;
}

/**
 * Returns whether the given locale uses a URL prefix (`/<code/>`) under the
 * active `@nuxtjs/i18n` strategy. Defaults to `prefix_except_default`.
 */
export function localeUsesPrefix(code: string, defaultLocale?: string, strategy?: string): boolean {
  const effectiveStrategy = strategy || DEFAULT_I18N_STRATEGY;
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

/**
 * Normalizes a string or object locale entry, lowercasing its URL `code`
 * while preserving the original BCP 47 tag as `language`.
 */
export function normalizeLocaleEntry(locale: I18nLocaleInput): NormalizedLocaleEntry {
  const rawCode = typeof locale === 'string' ? locale : locale.code;
  const base: Partial<I18nLocaleObject> = typeof locale === 'string'
    ? { name: rawCode, language: rawCode }
    : locale;
  const code = normalizeLocale(rawCode);

  return {
    ...base,
    code,
    language: base.language || rawCode,
    dir: base.dir || getLocaleDir(code),
  };
}

/**
 * Extracts and normalizes `nuxt.options.i18n` for build-time hooks, modules,
 * and `content.config.ts`.
 */
export function resolveI18nOptions(nuxtOptions: object): ResolvedI18nOptions {
  const rawValue = (nuxtOptions as { i18n?: false | ShadcnDocsI18nOptions }).i18n;
  const raw = rawValue && typeof rawValue === 'object' ? rawValue : undefined;
  const rawLocales = Array.isArray(raw?.locales) ? raw.locales : [];
  const locales = rawLocales.map(normalizeLocaleEntry);
  const codes = locales.map(locale => locale.code);
  const strategy = raw?.strategy || DEFAULT_I18N_STRATEGY;
  const defaultLocale = raw?.defaultLocale
    ? normalizeLocale(raw.defaultLocale)
    : codes[0];

  return {
    enabled: locales.length > 0,
    raw,
    locales,
    codes,
    defaultLocale,
    strategy,
  };
}
