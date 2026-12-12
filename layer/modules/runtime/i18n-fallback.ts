import { findLocaleFile } from '../../utils/locale';

const localeFiles = import.meta.glob<{ default: Record<string, unknown> }>('../../i18n/locales/*.json');

export default defineNuxtPlugin(async () => {
  const nuxtApp = useNuxtApp();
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
});
