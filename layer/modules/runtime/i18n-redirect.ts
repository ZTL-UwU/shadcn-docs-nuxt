import type { RouteLocationNormalized } from 'vue-router';
import { getLocaleRedirect } from '../../utils/locale';

export default defineNuxtPlugin(() => {
  const nuxtApp = useNuxtApp();
  const publicConfig = nuxtApp.$config.public;
  const i18nConfig = publicConfig.i18n as { defaultLocale?: string } | undefined;
  const shadcnDocsConfig = publicConfig.shadcnDocs;
  const strategy = shadcnDocsConfig?.i18nStrategy || 'prefix_except_default';
  const defaultLocale = shadcnDocsConfig?.defaultLocale || i18nConfig?.defaultLocale || 'en';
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
