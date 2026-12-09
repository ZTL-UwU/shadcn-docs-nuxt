import { defineNuxtModule } from '@nuxt/kit';

interface I18nOptions {
  locales?: Array<string | { code: string }>;
}

/**
 * Installs `@nuxtjs/i18n` from the layer, but only when the consumer configures `i18n`.
 * A site without `i18n` (like the playground) never loads the module.
 * P1 folds this into `modules/config.ts`, together with the locale file registration.
 */
export default defineNuxtModule({
  meta: {
    name: 'shadcn-docs:i18n',
  },
  moduleDependencies(nuxt) {
    const i18n = (nuxt.options as { i18n?: false | I18nOptions }).i18n;
    const dependencies: Record<string, { optional?: boolean }> = {};
    if (i18n && i18n.locales?.length) {
      dependencies['@nuxtjs/i18n'] = {};
    }
    return dependencies;
  },
});
