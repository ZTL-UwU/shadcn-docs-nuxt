import { existsSync } from 'node:fs';
import { createResolver, defineNuxtModule, extendPages } from '@nuxt/kit';
import { joinURL } from 'ufo';
import { getLocaleKey, normalizeLocale } from '../utils/locale';
import { blogFolderExists, findLocaleFolder, landingPageExists } from '../utils/pages';

interface ShadcnDocsI18nOptions {
  locales?: Array<string | { code: string }>;
  defaultLocale?: string;
  strategy?: string;
}

function consumerBlogIndexExists(rootDir: string): boolean {
  return existsSync(joinURL(rootDir, 'app', 'pages', 'blog', 'index.vue'))
    || existsSync(joinURL(rootDir, 'pages', 'blog', 'index.vue'));
}

function consumerBlogPostExists(rootDir: string): boolean {
  return existsSync(joinURL(rootDir, 'app', 'pages', 'blog', '[...slug].vue'))
    || existsSync(joinURL(rootDir, 'pages', 'blog', '[...slug].vue'));
}

export default defineNuxtModule({
  meta: {
    name: 'shadcn-docs:routing',
  },
  setup(_options, nuxt) {
    const { resolve } = createResolver(import.meta.url);
    const rootDir = nuxt.options.rootDir;

    const i18nOptions = (nuxt.options as unknown as { i18n?: false | ShadcnDocsI18nOptions }).i18n;
    const locales: Array<string | { code: string }> | undefined = i18nOptions && typeof i18nOptions === 'object' ? i18nOptions.locales : undefined;
    const isI18nEnabled = !!locales?.length;

    // Auto-import `useShadcnDocsI18n` so consumers and layer code can use it without explicit imports
    nuxt.hook('imports:extend', (imports) => {
      if (imports.some(item => item.name === 'useShadcnDocsI18n')) {
        return;
      }

      imports.push({
        name: 'useShadcnDocsI18n',
        from: resolve('../app/composables/useShadcnDocsI18n'),
      });
    });

    // Determine whether optional blog routes should be injected
    const blogEnabled = nuxt.options.shadcnDocs?.blog !== false;
    const blogCollections: string[] = [];
    if (blogEnabled) {
      if (isI18nEnabled && locales) {
        for (const locale of locales) {
          const code = normalizeLocale(typeof locale === 'string' ? locale : locale.code);
          const dir = findLocaleFolder(rootDir, code) || code;
          if (blogFolderExists(rootDir, dir)) {
            blogCollections.push(`blog_${getLocaleKey(code)}`);
          }
        }
      } else if (blogFolderExists(rootDir)) {
        blogCollections.push('blog');
      }
    }
    const hasBlog = blogCollections.length > 0;

    const injectLanding = !landingPageExists(rootDir);
    const injectBlogIndex = hasBlog && !consumerBlogIndexExists(rootDir);
    const injectBlogPost = hasBlog && !consumerBlogPostExists(rootDir);

    const existingPublic = (nuxt.options.runtimeConfig.public.shadcnDocs || {}) as Record<string, unknown>;
    nuxt.options.runtimeConfig.public.shadcnDocs = {
      ...existingPublic,
      hasLanding: injectLanding,
      blogCollections,
    };

    if (injectLanding || injectBlogIndex || injectBlogPost || isI18nEnabled) {
      extendPages((pages) => {
        // `@nuxtjs/i18n` prefixes routes during `pages:resolved`, so strip the
        // optional `/:lang?` segment from `pages/[[lang]]/[...slug].vue` to prevent
        // `/<locale>/:lang?/:slug(.*)*` from outranking the static `/<locale>` landing route.
        for (const page of pages) {
          if (page.path === '/:lang?/:slug(.*)*') {
            page.path = '/:slug(.*)*';
          }
        }

        // Register explicit routes ahead of the catch-all. `@nuxtjs/i18n` localizes
        // them according to the active strategy (`prefix_except_default`, `prefix`, etc.).
        if (injectBlogPost) {
          pages.unshift({
            name: 'blog-slug',
            path: '/blog/:slug(.*)*',
            file: resolve('../app/templates/blog-post.vue'),
          });
        }

        if (injectBlogIndex) {
          pages.unshift({
            name: 'blog',
            path: '/blog',
            file: resolve('../app/templates/blog-index.vue'),
          });
        }

        if (injectLanding) {
          pages.unshift({
            name: 'index',
            path: '/',
            file: resolve('../app/templates/landing.vue'),
          });
        }
      });
    }
  },
});
