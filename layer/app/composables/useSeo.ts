import type { SoftwareApp } from 'nuxt-schema-org/schema';
import type { MaybeRefOrGetter } from 'vue';
import type { SeoOrganization, SeoSchemaConfig } from '../types';
import type { BreadcrumbItem } from '../utils/navigation';
import { joinURL, withoutTrailingSlash } from 'ufo';
import { formatOgDescription, formatOgHeadline, formatOgTitle } from '../utils/ogImage';

export interface UseSeoOptions {
  /**
   * Page title.
   */
  title: MaybeRefOrGetter<string | undefined>;
  /**
   * Page description.
   */
  description: MaybeRefOrGetter<string | undefined>;
  /**
   * Open Graph page type (`article` for docs/blog posts, `website` for landing/index pages).
   */
  type?: MaybeRefOrGetter<'website' | 'article'>;
  /**
   * Optional static OG image URL (overrides dynamic OG image generation).
   */
  ogImage?: MaybeRefOrGetter<string | undefined>;
  /**
   * Optional OG image component override (e.g. `ShadcnDocs`, `Docs`, `Landing`).
   */
  ogComponent?: MaybeRefOrGetter<string | undefined>;
  /**
   * Optional eyebrow / section headline shown on the generated OG image.
   * Defaults to the parent breadcrumb title when breadcrumbs are provided.
   */
  headline?: MaybeRefOrGetter<string | undefined>;
  /**
   * Published ISO date string for `TechArticle` structured data.
   */
  publishedAt?: MaybeRefOrGetter<string | undefined>;
  /**
   * Last-modified ISO date string for `TechArticle` structured data.
   */
  modifiedAt?: MaybeRefOrGetter<string | undefined>;
  /**
   * Breadcrumb trail for `BreadcrumbList` structured data.
   */
  breadcrumbs?: MaybeRefOrGetter<BreadcrumbItem[] | undefined>;
}

type PublisherOrganization = SeoOrganization & {
  parentOrganization?: SeoOrganization;
};

function buildOrganizationNode(organization: PublisherOrganization | undefined) {
  if (!organization?.name) {
    return undefined;
  }

  const { parentOrganization, ...publisher } = organization;

  return defineOrganization({
    ...publisher,
    ...(parentOrganization?.name
      ? { parentOrganization: { '@type': 'Organization' as const, ...parentOrganization } }
      : {}),
  });
}

function buildIdentityNode(
  schema: SeoSchemaConfig | undefined,
  name: string,
  description: string | undefined,
) {
  const shared = {
    name,
    description,
    ...(schema?.sameAs?.length ? { sameAs: schema.sameAs } : {}),
  };

  const offers = typeof schema?.price === 'number'
    ? { offers: { price: schema.price, priceCurrency: schema.priceCurrency || 'USD' } }
    : {};

  switch (schema?.type) {
    case 'SoftwareApplication':
      return defineSoftwareApp({
        ...shared,
        applicationCategory: (schema.applicationCategory || 'DeveloperApplication') as SoftwareApp['applicationCategory'],
        operatingSystem: schema.operatingSystem || 'Web',
        ...offers,
      });
    case 'Product':
      return defineProduct({ ...shared, ...offers });
    case 'Person':
      return definePerson(shared);
    case 'Organization':
      // Avoid emitting a duplicate Organization node when the publisher is already configured
      return schema.organization?.name ? undefined : defineOrganization(shared);
    default:
      return undefined;
  }
}

/**
 * Sets complete page SEO metadata:
 * - Standard, Open Graph, and Twitter meta tags (`useSeoMeta`)
 * - Canonical link + `.md` markdown alternate (`useCanonical` from `nuxt-agent-discovery`)
 * - i18n `hreflang` alternates (`prefix_except_default` aware)
 * - Schema.org JSON-LD (`WebSite`, `Organization`, `TechArticle`, `BreadcrumbList`)
 * - Dynamic Takumi v2 OG image (`defineOgImage`) or custom static OG image
 */
export function useSeo(options: UseSeoOptions) {
  const route = useRoute();
  const site = useSiteConfig();
  const appConfig = useAppConfig();
  const runtimeConfig = useRuntimeConfig();
  const { locale, locales, defaultLocale, isEnabled: isI18nEnabled, switchLocalePath } = useShadcnDocsI18n();

  const title = computed(() => toValue(options.title));
  const description = computed(() => toValue(options.description));
  const type = computed(() => toValue(options.type) || 'article');
  const ogImage = computed(() => toValue(options.ogImage));
  const publishedAt = computed(() => toValue(options.publishedAt));
  const modifiedAt = computed(() => toValue(options.modifiedAt));
  const breadcrumbs = computed(() => toValue(options.breadcrumbs));

  const headline = computed(() => {
    const explicit = toValue(options.headline);
    if (explicit) {
      return explicit;
    }
    const trail = breadcrumbs.value;
    if (trail && trail.length > 1) {
      return trail[trail.length - 2]?.title;
    }
    return undefined;
  });

  const baseUrl = computed(() => site.url ? withoutTrailingSlash(site.url) : '');
  const normalizedPath = computed(() => withoutTrailingSlash(route.path) || '/');
  const canonicalUrl = computed(() => baseUrl.value ? joinURL(baseUrl.value, normalizedPath.value) : undefined);

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    twitterTitle: title,
    twitterDescription: description,
    ogType: type,
    ogUrl: canonicalUrl,
    ogLocale: computed(() => isI18nEnabled.value ? locale.value : undefined),
  });

  // Canonical link + markdown twin alternate via `nuxt-agent-discovery`.
  // Site root `/` maps to `/raw/index.md`; every other page maps to `<path>.md`.
  const rawPrefix = (runtimeConfig.public.agentDiscovery as { rawPrefix?: string } | undefined)?.rawPrefix || '/raw';
  useCanonical(() =>
    normalizedPath.value === '/' ? `${rawPrefix}/index.md` : `${normalizedPath.value}.md`,
  );

  // Hreflang alternate links for multi-locale sites (`prefix_except_default` aware).
  useHead({
    link: computed(() => {
      const links: Array<{ rel: 'alternate'; hreflang: string; href: string }> = [];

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

  // OG Image handling: explicit frontmatter URL > static appConfig string > dynamic Takumi template.
  const seoOgConfig = appConfig.seo?.ogImage;
  const staticOgImage = computed(() => {
    if (ogImage.value) {
      return ogImage.value;
    }
    if (typeof seoOgConfig === 'string' && seoOgConfig) {
      return seoOgConfig;
    }
    return undefined;
  });

  if (staticOgImage.value) {
    useSeoMeta({
      ogImage: staticOgImage,
      twitterImage: staticOgImage,
    });
  } else if (seoOgConfig !== false) {
    const ogOptions = typeof seoOgConfig === 'object' ? seoOgConfig : undefined;
    const configuredComponent = toValue(options.ogComponent) || ogOptions?.component || 'ShadcnDocs';
    const resolvedComponent = configuredComponent === 'Docs' && type.value === 'website'
      ? 'Landing'
      : configuredComponent;

    const ogTitle = formatOgTitle(title.value || site.name);
    const ogDescription = formatOgDescription(ogTitle, description.value);
    const ogHeadline = formatOgHeadline(headline.value);

    const props: Record<string, string> = {};
    if (ogTitle) {
      props.title = ogTitle;
    }
    if (ogDescription) {
      props.description = ogDescription;
    }
    if (ogHeadline && resolvedComponent !== 'Landing') {
      props.headline = ogHeadline;
    }
    if (resolvedComponent === 'ShadcnDocs' && ogOptions?.colorMode) {
      props.colorMode = ogOptions.colorMode;
    }

    defineOgImage(resolvedComponent as 'ShadcnDocs', props);
  }

  // Schema.org JSON-LD structured data
  const seoSchema = appConfig.seo?.schema;
  if (type.value === 'article') {
    const nodes = [
      defineArticle({
        '@type': 'TechArticle',
        'headline': title,
        'description': description,
        'datePublished': publishedAt,
        'dateModified': modifiedAt,
      }),
      defineBreadcrumb(computed(() => ({
        itemListElement: (breadcrumbs.value || []).map(item => ({
          name: item.title,
          item: item.path,
        })),
      }))),
    ];
    useSchemaOrg(nodes);
  } else {
    const siteName = site.name || title.value;
    const extraNodes = [
      buildOrganizationNode(seoSchema?.organization),
      siteName ? buildIdentityNode(seoSchema, siteName, description.value) : undefined,
    ].filter((node): node is NonNullable<typeof node> => node !== undefined);

    useSchemaOrg([
      defineWebSite({
        name: siteName,
        description,
      }),
      ...extraNodes,
    ]);
  }
}
