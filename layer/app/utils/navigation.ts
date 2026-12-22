import type { ContentNavigationItem } from '@nuxt/content';

export interface BreadcrumbItem {
  title: string;
  path: string;
  /** `false` for folders without an index page, whose `path` is not a real URL. */
  page?: boolean;
}

/**
 * Flattens a nested Content v3 navigation tree into leaf items.
 */
export function flattenNavigation(items?: ContentNavigationItem[]): ContentNavigationItem[] {
  return items?.flatMap(item =>
    item.children?.length
      ? flattenNavigation(item.children)
      : [item],
  ) || [];
}

/**
 * Strips the outer locale folder and/or `docs` folder wrapper from a
 * `queryCollectionNavigation` tree. Handles `prefix_except_default`,
 * `prefix`, and non-i18n sites uniformly.
 */
export function transformNavigation(
  data: ContentNavigationItem[],
  isI18nEnabled: boolean,
  locale?: string,
): ContentNavigationItem[] {
  let items = data;

  if (isI18nEnabled && locale) {
    const localeNode = items.find(item => item.path === `/${locale}`);
    if (localeNode?.children) {
      items = localeNode.children;
    }

    const localeDocsNode = items.find(item => item.path === `/${locale}/docs`);
    if (localeDocsNode?.children) {
      return localeDocsNode.children;
    }
  }

  const docsNode = items.find(item => item.path === '/docs');
  if (docsNode?.children) {
    return docsNode.children;
  }

  return items;
}

/**
 * Finds the breadcrumb trail from the root of the navigation tree to `path`.
 */
export function findPageBreadcrumbs(
  navigation: ContentNavigationItem[] | undefined,
  path: string,
  currentPath: BreadcrumbItem[] = [],
): BreadcrumbItem[] | undefined {
  if (!navigation) {
    return undefined;
  }

  for (const item of navigation) {
    const nextPath = [...currentPath, { title: item.title, path: item.path, page: item.page !== false }];

    if (item.path === path) {
      return nextPath;
    }

    if (item.children?.length) {
      const found = findPageBreadcrumbs(item.children, path, nextPath);
      if (found) {
        return found;
      }
    }
  }

  return undefined;
}

/**
 * Finds a navigation item by its exact `path`.
 */
export function findNavItemByPath(
  navigation: ContentNavigationItem[] | undefined,
  path: string,
): ContentNavigationItem | undefined {
  if (!navigation) {
    return undefined;
  }

  for (const item of navigation) {
    if (item.path === path) {
      return item;
    }
    if (item.children?.length) {
      const found = findNavItemByPath(item.children, path);
      if (found) {
        return found;
      }
    }
  }

  return undefined;
}

/**
 * Drops trailing slashes so `/guide/` and `/guide` compare equal.
 */
export function normalizePath(path: string): string {
  return path.replace(/\/+$/, '') || '/';
}

/**
 * Whether `path` is `base` itself or one of its descendants.
 */
export function isPathWithin(path: string, base: string): boolean {
  const current = normalizePath(path);
  const root = normalizePath(base);
  return current === root || (root === '/' ? true : current.startsWith(`${root}/`));
}

function containsNormalized(item: ContentNavigationItem, normalizedPath: string): boolean {
  if (normalizePath(item.path) === normalizedPath) {
    return true;
  }
  return !!item.children?.some(child => containsNormalized(child, normalizedPath));
}

/**
 * Whether the navigation item or any of its descendants is the page at `path`.
 */
export function navigationContains(item: ContentNavigationItem, path: string): boolean {
  return containsNormalized(item, normalizePath(path));
}

export interface NavigationGroup {
  title: string;
  icon?: string;
  items: ContentNavigationItem[];
}

/**
 * Splits a navigation tree into one group per top-level folder (with its
 * pages flattened) plus a leading untitled group for top-level pages.
 */
export function groupNavigation(navigation: ContentNavigationItem[] | null | undefined): NavigationGroup[] {
  const loose: ContentNavigationItem[] = [];
  const groups: NavigationGroup[] = [];

  for (const item of navigation ?? []) {
    if (item.children?.length) {
      groups.push({
        title: item.title,
        icon: typeof item.icon === 'string' ? item.icon : undefined,
        items: flattenNavigation(item.children),
      });
    } else {
      loose.push(item);
    }
  }

  return loose.length ? [{ title: '', items: loose }, ...groups] : groups;
}

/**
 * Provide a path (or a getter/ref) under this key to make the docs navigation
 * below treat it as the current page, e.g. in a preview on another route.
 */
export const DOCS_NAVIGATION_ACTIVE_PATH = 'shadcn-docs:navigation-active-path';
