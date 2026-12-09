import type { MaybeRefOrGetter } from 'vue';
import type { BreadcrumbItem } from '../utils/navigation';
import { joinURL, withoutTrailingSlash } from 'ufo';

export interface UseSeoOptions {
  title: MaybeRefOrGetter<string | undefined>;
  description: MaybeRefOrGetter<string | undefined>;
  type?: MaybeRefOrGetter<'website' | 'article'>;
  ogImage?: MaybeRefOrGetter<string | undefined>;
  publishedAt?: MaybeRefOrGetter<string | undefined>;
  modifiedAt?: MaybeRefOrGetter<string | undefined>;
  breadcrumbs?: MaybeRefOrGetter<BreadcrumbItem[] | undefined>;
}

/**
 * Core SEO composable skeleton for P1.
 * Sets meta tags, canonical URL, and i18n hreflang links.
 * P2C extends this with markdown alternates (`useCanonical`) and Schema.org JSON-LD.
 */
export function useSeo(options: UseSeoOptions) {
  const route = useRoute();
  const site = useSiteConfig();
  const { locale, locales, defaultLocale, isEnabled: isI18nEnabled, switchLocalePath } = useShadcnDocsI18n();

  const title = computed(() => toValue(options.title));
  const description = computed(() => toValue(options.description));
  const type = computed(() => toValue(options.type) || 'article');
  const ogImage = computed(() => toValue(options.ogImage));

  const baseUrl = computed(() => site.url ? withoutTrailingSlash(site.url) : '');
  const canonicalUrl = computed(() => baseUrl.value ? joinURL(baseUrl.value, route.path) : undefined);

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogUrl: canonicalUrl,
    ogLocale: computed(() => isI18nEnabled.value ? locale.value : undefined),
  });

  if (ogImage.value) {
    useSeoMeta({
      ogImage: ogImage.value,
      twitterImage: ogImage.value,
    });
  }

  useHead({
    link: computed(() => {
      const links: Array<
        | { rel: 'canonical'; href: string }
        | { rel: 'alternate'; hreflang: string; href: string }
      > = [];

      if (canonicalUrl.value) {
        links.push({
          rel: 'canonical',
          href: canonicalUrl.value,
        });
      }

      if (isI18nEnabled.value && baseUrl.value) {
        for (const loc of locales) {
          const localizedPath = switchLocalePath(loc.code);
          if (localizedPath) {
            links.push({
              rel: 'alternate',
              hreflang: loc.language || loc.code,
              href: joinURL(baseUrl.value, localizedPath),
            });
          }
        }

        const defaultPath = switchLocalePath(defaultLocale);
        if (defaultPath) {
          links.push({
            rel: 'alternate',
            hreflang: 'x-default',
            href: joinURL(baseUrl.value, defaultPath),
          });
        }
      }

      return links;
    }),
  });
}
