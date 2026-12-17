import type { H3Event } from 'h3';
import type { ShadcnDocsPublicRuntimeConfig } from '../../index';
import type { I18nLocaleInput } from '../../utils/locale';
import { DEFAULT_I18N_STRATEGY, getLocaleKey, localeUsesPrefix, normalizeLocale } from '../../utils/locale';

export type ContentCollectionKind = 'docs' | 'landing' | 'blog';

export interface ServerLocaleConfig {
  i18n?: {
    locales?: I18nLocaleInput[];
    defaultLocale?: string;
    strategy?: string;
  };
  shadcnDocs?: Partial<ShadcnDocsPublicRuntimeConfig>;
}

export interface ServerLocaleContext {
  availableLocales: string[];
  defaultLocale: string | undefined;
  strategy: string;
  hasLanding: boolean;
  blogCollections: string[] | undefined;
}

export interface ResolvedCollection {
  locale?: string;
  kind: ContentCollectionKind;
  collection: string;
}

export function getAvailableLocales(config: ServerLocaleConfig): string[] {
  if (config.shadcnDocs?.filteredLocales?.length) {
    return config.shadcnDocs.filteredLocales.map(locale => normalizeLocale(locale.code));
  }

  if (config.i18n?.locales?.length) {
    return config.i18n.locales.map(locale =>
      normalizeLocale(typeof locale === 'string' ? locale : locale.code),
    );
  }

  return [];
}

export function getI18nStrategy(config: ServerLocaleConfig): string {
  return config.shadcnDocs?.i18nStrategy || config.i18n?.strategy || DEFAULT_I18N_STRATEGY;
}

export function getDefaultLocale(
  config: ServerLocaleConfig,
  availableLocales: string[],
): string | undefined {
  const configured = config.shadcnDocs?.defaultLocale || config.i18n?.defaultLocale;
  if (configured) {
    return normalizeLocale(configured);
  }
  return availableLocales[0];
}

/**
 * Resolves the active i18n and content-collection metadata from Nitro runtime config.
 */
export function getServerLocaleContext(event: H3Event): ServerLocaleContext {
  const publicConfig = useRuntimeConfig(event).public as unknown as ServerLocaleConfig;
  const availableLocales = getAvailableLocales(publicConfig);

  return {
    availableLocales,
    defaultLocale: getDefaultLocale(publicConfig, availableLocales),
    strategy: getI18nStrategy(publicConfig),
    hasLanding: publicConfig.shadcnDocs?.hasLanding !== false,
    blogCollections: publicConfig.shadcnDocs?.blogCollections,
  };
}

export function getCollectionsToQuery(
  locale: string | undefined,
  availableLocales: string[],
  kind: ContentCollectionKind = 'docs',
): string[] {
  const normalized = locale ? normalizeLocale(locale) : undefined;
  if (normalized && availableLocales.includes(normalized)) {
    return [`${kind}_${getLocaleKey(normalized)}`];
  }

  return availableLocales.length > 0
    ? availableLocales.map(code => `${kind}_${getLocaleKey(code)}`)
    : [kind];
}

function normalizeRoutePath(path: string): string {
  const withLeading = path.startsWith('/') ? path : `/${path}`;
  return withLeading.replace(/\/+$/, '') || '/';
}

/**
 * Infers the locale code for a route path under `prefix_except_default`,
 * `prefix`, or `no_prefix` strategies. Returns `undefined` when i18n is off.
 */
export function getLocaleFromPath(
  path: string,
  availableLocales: string[],
  defaultLocale?: string,
  strategy?: string,
): string | undefined {
  if (!availableLocales.length) {
    return undefined;
  }

  const normalizedPath = normalizeRoutePath(path);
  const firstSegment = normalizeLocale(normalizedPath.split('/')[1] || '');

  if (
    firstSegment
    && availableLocales.includes(firstSegment)
    && localeUsesPrefix(firstSegment, defaultLocale, strategy)
  ) {
    return firstSegment;
  }

  if (defaultLocale && !localeUsesPrefix(defaultLocale, defaultLocale, strategy)) {
    return normalizeLocale(defaultLocale);
  }

  return undefined;
}

/**
 * Returns whether `path` is a locale root / landing page (`/` or `/<prefixed-locale>`).
 */
export function isLandingPath(
  path: string,
  availableLocales: string[],
  defaultLocale?: string,
  strategy?: string,
): boolean {
  const normalizedPath = normalizeRoutePath(path);
  if (normalizedPath === '/') {
    return true;
  }

  return availableLocales.some(
    code => localeUsesPrefix(code, defaultLocale, strategy) && normalizedPath === `/${code}`,
  );
}

/**
 * Maps a route path to its content collection (`landing`, `blog`, or `docs`,
 * suffixed with `_<localeKey>` when i18n is active).
 */
export function resolveCollectionForPath(
  path: string,
  config: ServerLocaleConfig,
): ResolvedCollection {
  const availableLocales = getAvailableLocales(config);
  const defaultLocale = getDefaultLocale(config, availableLocales);
  const strategy = getI18nStrategy(config);
  const normalizedPath = normalizeRoutePath(path);
  const locale = getLocaleFromPath(normalizedPath, availableLocales, defaultLocale, strategy);

  let relativePath = normalizedPath;
  if (locale && localeUsesPrefix(locale, defaultLocale, strategy)) {
    const prefix = `/${locale}`;
    if (normalizedPath === prefix) {
      relativePath = '/';
    } else if (normalizedPath.startsWith(`${prefix}/`)) {
      relativePath = normalizedPath.slice(prefix.length) || '/';
    }
  }

  let kind: ContentCollectionKind = 'docs';
  if (relativePath === '/') {
    kind = 'landing';
  } else if (relativePath === '/blog' || relativePath.startsWith('/blog/')) {
    kind = 'blog';
  }

  return {
    locale,
    kind,
    collection: locale ? `${kind}_${getLocaleKey(locale)}` : kind,
  };
}

export function isNavigationPath(path: string): boolean {
  return path.endsWith('.navigation') || path.includes('/.navigation/');
}
