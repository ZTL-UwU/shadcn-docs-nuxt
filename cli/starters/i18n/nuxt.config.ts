export default defineNuxtConfig({
  extends: ['shadcn-docs-nuxt'],

  site: {
    name: 'My Docs',
    url: 'https://example.com',
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', language: 'en-US' },
      { code: 'zh-cn', name: '简体中文', language: 'zh-CN' },
    ],
  },

  compatibilityDate: '2026-12-01',
});
