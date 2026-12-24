import type { DefinedCollection } from '@nuxt/content';
import { defineCollection, defineContentConfig, property } from '@nuxt/content';
import { useNuxt } from '@nuxt/kit';
import { resolve } from 'pathe';
import { z } from 'zod';
import { getLocaleKey, localeUsesPrefix, resolveI18nOptions } from './utils/locale';
import { blogFolderExists, docsFolderExists, findLocaleFolder, landingPageExists } from './utils/pages';

const { options } = useNuxt();
const cwd = resolve(options.rootDir, 'content');
const i18n = resolveI18nOptions(options);

const hasLandingPage = landingPageExists(options.rootDir);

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
    // `@nuxtjs/sitemap` writes `null` for `sitemap: false` / `noindex` pages in
    // `content:file:afterParse`; `.default(true)` would overwrite `null` back to `true`.
    sitemap: z.boolean().optional(),
    modifiedAt: z.string().optional(),
  });
}

function createDocsSchema() {
  return z.object({
    // Docus standard frontmatter
    links: z.array(linkSchema).optional(),
    seo: seoSchema,
    sitemap: z.boolean().optional(),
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
    sitemap: z.boolean().optional(),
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

/** One set of collections per locale, or a single unsuffixed set without i18n. */
const contentRoots = i18n.enabled
  ? i18n.codes.map(code => ({
      suffix: `_${getLocaleKey(code)}`,
      dir: findLocaleFolder(options.rootDir, code) || code,
      prefix: localeUsesPrefix(code, i18n.defaultLocale, i18n.strategy) ? `/${code}` : '',
    }))
  : [{ suffix: '', dir: '', prefix: '' }];

const collections: Record<string, DefinedCollection> = {};

for (const { suffix, dir, prefix } of contentRoots) {
  const hasDocsFolder = docsFolderExists(options.rootDir, dir);
  const hasBlogFolder = blogFolderExists(options.rootDir, dir);
  const base = dir ? `${dir}/` : '';

  if (!hasLandingPage) {
    collections[`landing${suffix}`] = defineCollection({
      type: 'page',
      source: {
        cwd,
        // Nuxt Studio maps files through `include` alone, so the locale folder has to be
        // part of it. The `*` makes Content strip that folder from the page path.
        include: base ? `${base}*(index).md` : 'index.md',
        prefix: prefix || '/',
      },
      schema: createLandingSchema(),
    });
  }

  collections[`docs${suffix}`] = defineCollection({
    type: 'page',
    source: {
      cwd,
      // Use `**` (not `**/*`) so `.navigation.yml` files are always included
      include: hasDocsFolder ? `${base}docs/**` : `${base}**`,
      prefix: hasDocsFolder ? `${prefix}/docs` : (prefix || '/'),
      exclude: [
        `${base}index.md`,
        ...(hasBlogFolder ? [`${base}blog/**`] : []),
      ],
    },
    schema: createDocsSchema(),
  });

  if (hasBlogFolder) {
    collections[`blog${suffix}`] = defineCollection({
      type: 'page',
      source: {
        cwd,
        include: `${base}blog/**`,
        prefix: `${prefix}/blog`,
      },
      schema: createBlogSchema(),
    });
  }
}

export default defineContentConfig({ collections });
