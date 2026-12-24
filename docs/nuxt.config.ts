const folders: Record<string, string> = {
  '/getting-started': '/getting-started/introduction',
  '/getting-started/writing': '/getting-started/writing/markdown',
  '/getting-started/upgrade': '/getting-started/upgrade/v1',
  '/components': '/components/prose/markdown',
  '/components/prose': '/components/prose/markdown',
  '/components/docs': '/components/docs/alert',
  '/components/page': '/components/page/accordion',
  '/api': '/api/configuration/shadcn-docs',
  '/api/configuration': '/api/configuration/shadcn-docs',
  '/api/integrations': '/api/integrations/carbon-ads',
  '/api/advanced': '/api/advanced/override',
};

function folderRedirects(prefix: string) {
  return Object.fromEntries(Object.entries(folders).map(([from, to]) => [
    `${prefix}${from}`,
    { redirect: { to: `${prefix}${to}`, statusCode: 301 } },
  ]));
}

export default defineNuxtConfig({
  extends: ['../layer'],

  site: {
    name: 'shadcn-docs-nuxt',
    url: 'https://shadcn-docs-nuxt.vercel.app',
  },

  runtimeConfig: {
    public: {
      umami: {
        websiteId: '',
        scriptUrl: 'https://cloud.umami.is/script.js',
      },
    },
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', language: 'en-US' },
      { code: 'zh-cn', name: '简体中文', language: 'zh-CN' },
    ],
  },

  content: {
    build: {
      markdown: {
        highlight: {
          // Added to the languages the layer already loads.
          langs: ['tsx', 'mermaid'],
        },
      },
    },
  },

  routeRules: {
    '/zhcn': { redirect: { to: '/zh-cn', statusCode: 301 } },
    '/zhcn/**': { redirect: { to: '/zh-cn/**', statusCode: 301 } },
    // v1 locales dropped in v2 redirect to their English counterparts.
    '/fr': { redirect: { to: '/', statusCode: 301 } },
    '/fr/**': { redirect: { to: '/**', statusCode: 301 } },
    '/it': { redirect: { to: '/', statusCode: 301 } },
    '/it/**': { redirect: { to: '/**', statusCode: 301 } },
    '/km': { redirect: { to: '/', statusCode: 301 } },
    '/km/**': { redirect: { to: '/**', statusCode: 301 } },
    // v1 had two localized blog posts nested under `/blog/<locale>/v1-1`.
    '/blog/fr/v1-1': { redirect: { to: '/blog/v1-1', statusCode: 301 } },
    '/blog/km/v1-1': { redirect: { to: '/blog/v1-1', statusCode: 301 } },
    // v1 folder URLs (`navigation.redirect` in `_dir.yml`) keep landing on their first page.
    ...folderRedirects(''),
    ...folderRedirects('/zh-cn'),
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
    },
  },

  compatibilityDate: '2026-12-01',
});
