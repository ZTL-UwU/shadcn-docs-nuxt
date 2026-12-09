import type { ContentNavigationItem } from '@nuxt/content';

export interface BreadcrumbItem {
  title: string;
  path: string;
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
    const nextPath = [...currentPath, { title: item.title, path: item.path }];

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
