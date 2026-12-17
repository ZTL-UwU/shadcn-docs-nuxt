import { existsSync } from 'node:fs';
import { createResolver, defineNuxtModule, extendPages } from '@nuxt/kit';
import { joinURL } from 'ufo';
import { getLocaleKey, resolveI18nOptions } from '../utils/locale';
import { blogFolderExists, findLocaleFolder, landingPageExists } from '../utils/pages';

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

    const i18n = resolveI18nOptions(nuxt.options);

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
      if (i18n.enabled) {
        for (const code of i18n.codes) {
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

    nuxt.options.runtimeConfig.public.shadcnDocs = {
      ...nuxt.options.runtimeConfig.public.shadcnDocs,
      hasLanding: injectLanding,
      blogCollections,
    };

    if (injectLanding || injectBlogIndex || injectBlogPost || i18n.enabled) {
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
