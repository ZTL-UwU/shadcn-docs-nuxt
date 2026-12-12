import { existsSync, readdirSync } from 'node:fs';
import { joinURL } from 'ufo';
import { normalizeLocale } from './locale';

/**
 * Checks if the consumer defines their own landing page (`app/pages/index.vue`
 * or legacy `pages/index.vue`). When true, the layer skips the `landing`
 * collection and default `/` template route.
 */
export function landingPageExists(rootDir: string): boolean {
  return existsSync(joinURL(rootDir, 'app', 'pages', 'index.vue'))
    || existsSync(joinURL(rootDir, 'pages', 'index.vue'));
}

/**
 * Checks if a `docs/` subfolder exists under `content/` (or `content/<locale>/`).
 * When true, docs are scoped to that folder with a `/docs` prefix.
 */
export function docsFolderExists(rootDir: string, locale?: string): boolean {
  const docsPath = locale
    ? joinURL(rootDir, 'content', locale, 'docs')
    : joinURL(rootDir, 'content', 'docs');
  return existsSync(docsPath);
}

/**
 * Checks if a `blog/` subfolder exists under `content/` (or `content/<locale>/`).
 * When true, optional `blog[_<locale>]` collections and blog routes are enabled.
 */
export function blogFolderExists(rootDir: string, locale?: string): boolean {
  const blogPath = locale
    ? joinURL(rootDir, 'content', locale, 'blog')
    : joinURL(rootDir, 'content', 'blog');
  return existsSync(blogPath);
}

/**
 * Finds the content directory for a locale case-insensitively (e.g. `zh-CN` and
 * `zh-cn` both match). Returns the on-disk directory name.
 */
export function findLocaleFolder(rootDir: string, locale: string): string | undefined {
  const contentDir = joinURL(rootDir, 'content');
  if (!existsSync(contentDir)) {
    return undefined;
  }

  return readdirSync(contentDir).find(dir => normalizeLocale(dir) === normalizeLocale(locale));
}
