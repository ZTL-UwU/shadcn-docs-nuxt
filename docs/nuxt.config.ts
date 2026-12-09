export default defineNuxtConfig({
  extends: ['../layer'],

  site: {
    name: 'shadcn-docs-nuxt',
    url: 'https://shadcn-docs-nuxt.vercel.app',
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
