import type { Nuxt } from 'nuxt/schema';
import { existsSync, watch } from 'node:fs';
import { createResolver, defineNuxtModule, extendPages, logger } from '@nuxt/kit';
import { resolve as resolvePath } from 'pathe';
import { joinURL } from 'ufo';
import { getLocaleKey, resolveI18nOptions } from '../utils/locale';
import { blogFolderExists, findLocaleFolder, landingPageExists } from '../utils/pages';

const log = logger.withTag('shadcn-docs');

function consumerBlogIndexExists(rootDir: string): boolean {
  return existsSync(joinURL(rootDir, 'app', 'pages', 'blog', 'index.vue'))
    || existsSync(joinURL(rootDir, 'pages', 'blog', 'index.vue'));
}

function consumerBlogPostExists(rootDir: string): boolean {
  return existsSync(joinURL(rootDir, 'app', 'pages', 'blog', '[...slug].vue'))
    || existsSync(joinURL(rootDir, 'pages', 'blog', '[...slug].vue'));
}

/**
 * Restarts Nuxt when `content/`, a locale folder, or a `docs/` or `blog/` folder in one of them
 * appears or disappears. `builder:watch` never reports these: `@nuxt/content` ignores `content/**`.
 */
function watchContentFolders(nuxt: Nuxt, localeDirs: string[]) {
  const contentDir = joinURL(nuxt.options.rootDir, 'content');
  const roots = [contentDir, ...localeDirs];
  const getFolders = () => roots
    .flatMap(root => [root, joinURL(root, 'docs'), joinURL(root, 'blog')])
    .filter(folder => existsSync(folder))
    .join('\n');

  const initialFolders = getFolders();
  const watchedDirs = existsSync(contentDir) ? roots.filter(root => existsSync(root)) : [nuxt.options.rootDir];
  let restarting = false;
  const watchers = watchedDirs.map(dir => watch(dir, () => {
    if (!restarting && getFolders() !== initialFolders) {
      restarting = true;
      nuxt.callHook('restart');
    }
  }));
  nuxt.hook('close', () => watchers.forEach(watcher => watcher.close()));
}

export default defineNuxtModule({
  meta: {
    name: 'shadcn-docs:routing',
  },
  setup(_options, nuxt) {
    const { resolve } = createResolver(import.meta.url);
    const rootDir = nuxt.options.rootDir;

    const i18n = resolveI18nOptions(nuxt.options);

    if (rootDir !== resolve('..') && !existsSync(joinURL(rootDir, 'content'))) {
      log.warn('No `content/` folder found, so the site has no pages. Create `content/index.md` to start.');
    }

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

    // Routes and collections depend on which of these exist at startup, so creating or
    // deleting one while the dev server runs needs a restart.
    if (nuxt.options.dev) {
      watchContentFolders(nuxt, i18n.enabled
        ? i18n.codes.map(code => joinURL(rootDir, 'content', findLocaleFolder(rootDir, code) || code))
        : []);

      const consumerPages = ['index.vue', 'blog/index.vue', 'blog/[...slug].vue']
        .map(page => resolvePath(nuxt.options.srcDir, 'pages', page));
      nuxt.hook('builder:watch', (event, path) => {
        if ((event === 'add' || event === 'unlink') && consumerPages.includes(resolvePath(nuxt.options.srcDir, path))) {
          return nuxt.callHook('restart');
        }
      });
    }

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
