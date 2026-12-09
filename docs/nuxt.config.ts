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
          langs: [
            'bash',
            'diff',
            'json',
            'js',
            'ts',
            'tsx',
            'html',
            'css',
            'vue',
            'shell',
            'mdc',
            'md',
            'yaml',
            'mermaid',
          ],
        },
      },
    },
  },

  routeRules: {
    '/zhcn': { redirect: { to: '/zh-cn', statusCode: 301 } },
    '/zhcn/**': { redirect: { to: '/zh-cn/**', statusCode: 301 } },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
    },
  },

  compatibilityDate: '2026-12-01',
});
