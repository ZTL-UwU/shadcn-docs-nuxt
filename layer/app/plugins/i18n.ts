import type { RouteLocationNormalized } from 'vue-router';
import { findLocaleFile, getLocaleRedirect } from '../../utils/locale';

const localeFiles = import.meta.glob<{ default: Record<string, unknown> }>('../../i18n/locales/*.json');

export default defineNuxtPlugin(async () => {
  const nuxtApp = useNuxtApp();
  const publicConfig = nuxtApp.$config.public;
  const i18nConfig = publicConfig.i18n as { defaultLocale?: string } | undefined;

  if (!i18nConfig) {
    const appConfig = useAppConfig();
    const configuredLocale = appConfig.docs?.locale || 'en';

    let locale = configuredLocale;
    let resolvedMessages: Record<string, unknown> = {};

    const fileNames = Object.keys(localeFiles).map(key => key.split('/').pop()!);
    const fileName = findLocaleFile(configuredLocale, fileNames);
    const localeLoader = fileName ? localeFiles[`../../i18n/locales/${fileName}`] : undefined;

    if (localeLoader) {
      const localeModule = await localeLoader();
      resolvedMessages = localeModule.default;
    } else {
      console.warn(`[shadcn-docs] Missing locale file for "${configuredLocale}". Falling back to "en".`);
      locale = 'en';
      const fallbackLoader = localeFiles['../../i18n/locales/en.json'];
      if (fallbackLoader) {
        const fallbackModule = await fallbackLoader();
        resolvedMessages = fallbackModule.default;
      }
    }

    nuxtApp.provide('locale', locale);
    nuxtApp.provide('localeMessages', resolvedMessages);
    return;
  }

  const shadcnDocsConfig = publicConfig.shadcnDocs;
  const strategy = shadcnDocsConfig?.i18nStrategy || 'prefix_except_default';
  const defaultLocale = shadcnDocsConfig?.defaultLocale || i18nConfig.defaultLocale || 'en';
  const localeCodes = (shadcnDocsConfig?.filteredLocales || []).map(item => item.code);

  addRouteMiddleware((to: RouteLocationNormalized) => {
    // Only redirect `/` to `/<locale>` when the consumer explicitly chose `prefix` strategy.
    // Under `prefix_except_default` (our default), `/` is the default locale's root page.
    if (strategy === 'prefix' && to.path === '/') {
      const cookieLocale = useCookie('i18n_redirected').value || defaultLocale;
      return navigateTo(`/${cookieLocale}`);
    }

    // Content paths are lowercase, so uppercase locale prefixes (e.g. `/zh-CN/...`) redirect.
    const redirect = getLocaleRedirect(to.fullPath, localeCodes, defaultLocale, strategy);
    if (redirect) {
      return navigateTo(redirect, { redirectCode: 301 });
    }
  });
});
