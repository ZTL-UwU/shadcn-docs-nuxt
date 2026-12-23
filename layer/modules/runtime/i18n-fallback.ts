import { findLocaleFile } from '../../utils/locale';

const localeFiles = import.meta.glob<{ default: Record<string, unknown> }>('../../i18n/locales/*.json');

export default defineNuxtPlugin(async () => {
  const nuxtApp = useNuxtApp();
  const appConfig = useAppConfig();
  const configuredLocale = appConfig.docs?.locale || 'en';

  let resolvedMessages: Record<string, unknown> = {};

  const fileNames = Object.keys(localeFiles).map(key => key.split('/').pop()!);
  const fileName = findLocaleFile({ code: configuredLocale }, fileNames);
  const localeLoader = fileName ? localeFiles[`../../i18n/locales/${fileName}`] : undefined;

  if (localeLoader) {
    const localeModule = await localeLoader();
    resolvedMessages = localeModule.default;
  } else {
    console.warn(`[shadcn-docs] No UI translation for "${configuredLocale}", so buttons and labels stay in English.`);
    const fallbackLoader = localeFiles['../../i18n/locales/en.json'];
    if (fallbackLoader) {
      const fallbackModule = await fallbackLoader();
      resolvedMessages = fallbackModule.default;
    }
  }

  nuxtApp.provide('locale', configuredLocale);
  nuxtApp.provide('localeMessages', resolvedMessages);
});
