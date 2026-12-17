import type { ComputedRef, Ref } from 'vue';
import type { ShadcnDocsLocaleEntry } from '../../index';
import { computed, ref } from 'vue';
import { getLocaleDir } from '../../utils/locale';

type I18nNuxtApp = ReturnType<typeof useNuxtApp> & {
  $i18n?: {
    locale: Ref<string>;
    t: (key: string, params?: Record<string, unknown>) => string;
  };
  $locale?: string;
  $localeMessages?: Record<string, unknown>;
  $localePath?: (path: string, locale?: string) => string;
  $switchLocalePath?: (locale: string) => string;
};

function interpolate(template: string, params?: Record<string, unknown>): string {
  if (!params) {
    return template;
  }
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = params[key];
    return value === undefined || value === null ? `{${key}}` : String(value);
  });
}

function lookupMessage(messages: Record<string, unknown>, key: string): string | undefined {
  const result = key.split('.').reduce<unknown>(
    (acc, part) => (acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[part] : undefined),
    messages,
  );
  return typeof result === 'string' ? result : undefined;
}

export interface UseShadcnDocsI18nReturn {
  isEnabled: Ref<boolean>;
  locale: Ref<string>;
  locales: ShadcnDocsLocaleEntry[];
  defaultLocale: string;
  strategy: string;
  lang: ComputedRef<string>;
  dir: ComputedRef<'ltr' | 'rtl'>;
  t: (key: string, params?: Record<string, unknown>) => string;
  localePath: (path: string, locale?: string) => string;
  switchLocalePath: (locale: string) => string;
}

export function useShadcnDocsI18n(): UseShadcnDocsI18nReturn {
  const config = useRuntimeConfig().public;
  const nuxtApp = useNuxtApp() as I18nNuxtApp;
  const isEnabled = ref(!!config.i18n);

  if (!isEnabled.value) {
    const configuredLocale = nuxtApp.$locale || 'en';
    const locale = ref(configuredLocale);
    const localeMessages = nuxtApp.$localeMessages || {};

    return {
      isEnabled,
      locale,
      locales: [],
      defaultLocale: configuredLocale,
      strategy: 'no_prefix',
      lang: computed(() => locale.value),
      dir: computed(() => getLocaleDir(locale.value)),
      localePath: (path: string) => path,
      switchLocalePath: () => '',
      t: (key: string, params?: Record<string, unknown>): string => {
        const found = lookupMessage(localeMessages, key);
        return found ? interpolate(found, params) : key;
      },
    };
  }

  const locale = nuxtApp.$i18n?.locale || ref('en');
  const t = nuxtApp.$i18n?.t || ((key: string) => key);
  const shadcnDocs = config.shadcnDocs;
  const filteredLocales = shadcnDocs?.filteredLocales || [];
  const defaultLocale = shadcnDocs?.defaultLocale || (config.i18n as { defaultLocale?: string } | undefined)?.defaultLocale || 'en';
  const strategy = shadcnDocs?.i18nStrategy || 'prefix_except_default';

  const currentLocaleObj = computed(() =>
    filteredLocales.find(item => item.code === locale.value),
  );

  return {
    isEnabled,
    locale,
    locales: filteredLocales,
    defaultLocale,
    strategy,
    lang: computed(() => currentLocaleObj.value?.language || locale.value),
    dir: computed(() => currentLocaleObj.value?.dir || getLocaleDir(locale.value)),
    t,
    localePath: nuxtApp.$localePath || ((path: string) => path),
    switchLocalePath: nuxtApp.$switchLocalePath || (() => ''),
  };
}
