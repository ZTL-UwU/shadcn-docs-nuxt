import { defineCollection, defineContentConfig } from '@nuxt/content';
import { useNuxt } from '@nuxt/kit';
import { resolve } from 'pathe';

// Placeholder collection for P0. P1 replaces it with the landing, docs and blog
// collections (one per locale) and the full frontmatter schema.

interface I18nOptions {
  defaultLocale?: string;
  locales?: Array<string | { code: string }>;
}

const { options } = useNuxt();
const cwd = resolve(options.rootDir, 'content');
const i18n = (options as { i18n?: false | I18nOptions }).i18n || undefined;
const localeCodes = (i18n?.locales ?? []).map(locale => typeof locale === 'string' ? locale : locale.code);

// With `prefix_except_default`, the default locale lives at `/` and the others under `/<code>`.
const source = localeCodes.length
  ? localeCodes.map(code => ({
      cwd,
      include: `${code}/**`,
      prefix: code === i18n?.defaultLocale ? '/' : `/${code}`,
    }))
  : [{ cwd, include: '**' }];

export default defineContentConfig({
  collections: {
    docs: defineCollection({
      type: 'page',
      source,
    }),
  },
});
