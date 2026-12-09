import type { DefinedCollection } from '@nuxt/content';
import { defineCollection, defineContentConfig, property } from '@nuxt/content';
import { useNuxt } from '@nuxt/kit';
import { resolve } from 'pathe';
import { z } from 'zod';
import { getLocaleKey, localeUsesPrefix, normalizeLocale } from './utils/locale';
import { blogFolderExists, docsFolderExists, findLocaleFolder, landingPageExists } from './utils/pages';

interface I18nOptions {
  defaultLocale?: string;
  strategy?: string;
  locales?: Array<string | { code: string }>;
}

const { options } = useNuxt();
const cwd = resolve(options.rootDir, 'content');
const i18n = (options as { i18n?: false | I18nOptions }).i18n || undefined;
const locales = i18n?.locales;
const strategy = i18n?.strategy || 'prefix_except_default';
const defaultLocale = i18n?.defaultLocale
  ? normalizeLocale(i18n.defaultLocale)
  : locales?.[0]
    ? normalizeLocale(typeof locales[0] === 'string' ? locales[0] : locales[0].code)
    : undefined;

const hasLandingPage = landingPageExists(options.rootDir);
const hasDocsFolder = docsFolderExists(options.rootDir);
const hasBlogFolder = blogFolderExists(options.rootDir);

const seoSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  ogImage: property(z.string()).editor({ input: 'media' }).optional(),
}).catchall(z.unknown()).optional();

const badgeSchema = z.object({
  value: z.string(),
  icon: property(z.string()).editor({ input: 'icon' }).optional(),
  to: z.string().optional(),
  target: z.string().optional(),
  type: z.enum(['default', 'info', 'warning', 'success', 'danger', 'lime']).optional(),
  variant: z.enum(['default', 'secondary', 'destructive', 'outline']).optional(),
  size: z.enum(['sm', 'md']).optional(),
});

const authorSchema = z.object({
  name: z.string(),
  username: z.string().optional(),
  avatar: property(z.string()).editor({ input: 'media' }).optional(),
  to: z.string().optional(),
  target: z.string().optional(),
});

const linkSchema = z.object({
  label: z.string(),
  icon: property(z.string()).editor({ input: 'icon' }).optional(),
  to: z.string(),
  target: z.string().optional(),
});

function createLandingSchema() {
  return z.object({
    seo: seoSchema,
    sitemap: z.boolean().default(true),
    modifiedAt: z.string().optional(),
  });
}

function createDocsSchema() {
  return z.object({
    // Docus standard frontmatter
    links: z.array(linkSchema).optional(),
    seo: seoSchema,
    sitemap: z.boolean().default(true),
    modifiedAt: z.string().optional(),

    // shadcn-docs-nuxt frontmatter
    icon: property(z.string()).editor({ input: 'icon' }).optional(),
    badges: z.array(badgeSchema).optional(),
    navBadges: z.array(badgeSchema).optional(),
    // Content stores an unset boolean as `false`, so truncation, which is on
    // unless a page turns it off, needs an explicit `true` default.
    navTruncate: z.boolean().default(true),
    authors: z.array(authorSchema).optional(),
    aside: z.boolean().default(true),
    toc: z.boolean().default(true),
    prevNext: z.boolean().default(true),
    breadcrumb: z.boolean().default(true),
    editLink: z.boolean().default(true),
    fullpage: z.boolean().optional(),
    // Unset reads as `false` too, so the sidebar takes a folder's tri-state
    // `collapse` from its `navigation` object (`.navigation.yml`) instead.
    collapse: z.boolean().optional(),
    sidebar: z.object({
      style: z.enum(['default', 'tree', 'group']).optional(),
    }).optional(),
    redirect: z.string().optional(),
  });
}

function createBlogSchema() {
  return z.object({
    seo: seoSchema,
    sitemap: z.boolean().default(true),
    modifiedAt: z.string().optional(),
    date: z.date().optional(),
    image: property(z.string()).editor({ input: 'media' }).optional(),
    authors: z.array(authorSchema).optional(),
    tags: z.array(z.string()).optional(),
    excerpt: z.object({
      type: z.string(),
      children: z.any(),
    }).optional(),
    badges: z.array(badgeSchema).optional(),
    toc: z.boolean().default(true),
    prevNext: z.boolean().default(true),
    breadcrumb: z.boolean().default(true),
    editLink: z.boolean().default(true),
  });
}

const collections: Record<string, DefinedCollection> = {};

if (locales && Array.isArray(locales) && locales.length > 0) {
  for (const locale of locales) {
    const code = normalizeLocale(typeof locale === 'string' ? locale : locale.code);
    const collectionKey = getLocaleKey(code);
    const dir = findLocaleFolder(options.rootDir, code) || code;
    const hasLocaleDocs = docsFolderExists(options.rootDir, dir);
    const hasLocaleBlog = blogFolderExists(options.rootDir, dir);

    const prefixed = localeUsesPrefix(code, defaultLocale, strategy);
    const localePrefix = prefixed ? `/${code}` : '';

    if (!hasLandingPage) {
      collections[`landing_${collectionKey}`] = defineCollection({
        type: 'page',
        source: {
          cwd: resolve(cwd, dir),
          include: 'index.md',
          prefix: localePrefix || '/',
        },
        schema: createLandingSchema(),
      });
    }

    collections[`docs_${collectionKey}`] = defineCollection({
      type: 'page',
      source: {
        cwd,
        // Use `**` (not `**/*`) so `.navigation.yml` files are always included
        include: hasLocaleDocs ? `${dir}/docs/**` : `${dir}/**`,
        prefix: hasLocaleDocs ? `${localePrefix}/docs` : (localePrefix || '/'),
        exclude: [
          `${dir}/index.md`,
          ...(hasLocaleBlog ? [`${dir}/blog/**`] : []),
        ],
      },
      schema: createDocsSchema(),
    });

    if (hasLocaleBlog) {
      collections[`blog_${collectionKey}`] = defineCollection({
        type: 'page',
        source: {
          cwd,
          include: `${dir}/blog/**`,
          prefix: `${localePrefix}/blog`,
        },
        schema: createBlogSchema(),
      });
    }
  }
} else {
  if (!hasLandingPage) {
    collections.landing = defineCollection({
      type: 'page',
      source: {
        cwd,
        include: 'index.md',
        prefix: '/',
      },
      schema: createLandingSchema(),
    });
  }

  collections.docs = defineCollection({
    type: 'page',
    source: {
      cwd,
      include: hasDocsFolder ? 'docs/**' : '**',
      prefix: hasDocsFolder ? '/docs' : '/',
      exclude: [
        'index.md',
        ...(hasBlogFolder ? ['blog/**'] : []),
      ],
    },
    schema: createDocsSchema(),
  });

  if (hasBlogFolder) {
    collections.blog = defineCollection({
      type: 'page',
      source: {
        cwd,
        include: 'blog/**',
        prefix: '/blog',
      },
      schema: createBlogSchema(),
    });
  }
}

export default defineContentConfig({ collections });
