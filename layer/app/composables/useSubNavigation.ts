import type { ContentNavigationItem } from '@nuxt/content';
import type { Ref } from 'vue';
import type { PageBadge } from '../types';

export function getFirstPagePath(item: ContentNavigationItem): string {
  if (typeof item.redirect === 'string' && item.redirect) {
    return item.redirect;
  }

  let current = item;
  while (current.children?.length) {
    const next = current.children[0]!;
    if (typeof next.redirect === 'string' && next.redirect) {
      return next.redirect;
    }
    current = next;
  }

  return current.path;
}

export function useSubNavigation(providedNavigation?: Ref<ContentNavigationItem[] | null | undefined>) {
  const route = useRoute();
  const appConfig = useAppConfig();
  const navigation = providedNavigation ?? inject<Ref<ContentNavigationItem[] | null | undefined>>('navigation');

  const isDocsPage = computed(() => route.meta.layout === 'docs');

  const subNavigationMode = computed(() => {
    if (!isDocsPage.value) {
      return undefined;
    }
    return appConfig.navigation?.sub;
  });

  const currentSection = computed(() => {
    if (!subNavigationMode.value || !navigation?.value) {
      return undefined;
    }
    return navigation.value.find(item =>
      route.path === item.path || route.path.startsWith(`${item.path}/`),
    );
  });

  const sections = computed(() => {
    if (!subNavigationMode.value || !navigation?.value) {
      return [];
    }
    return navigation.value
      .filter(item => item.children?.length)
      .map(item => ({
        label: item.title,
        icon: item.icon as string | undefined,
        badges: (Array.isArray(item.navBadges) ? item.navBadges : []) as PageBadge[],
        to: getFirstPagePath(item),
        active: route.path === item.path || route.path.startsWith(`${item.path}/`),
      }));
  });

  const sidebarNavigation = computed(() => {
    if (subNavigationMode.value && currentSection.value) {
      return currentSection.value.children || [];
    }
    return navigation?.value || [];
  });

  return {
    subNavigationMode,
    sections,
    currentSection,
    sidebarNavigation,
  };
}
