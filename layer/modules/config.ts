import type { ModuleOptions as AgentDiscoveryOptions } from 'nuxt-agent-discovery';
import { existsSync, readdirSync } from 'node:fs';
import { addPlugin, createResolver, defineNuxtModule, hasNuxtModule, installModule, logger } from '@nuxt/kit';
import { defu } from 'defu';
import { getGitBranch, getGitEnv, getLocalGitInfo } from '../utils/git';
import { findLocaleFile, getLocaleDir, normalizeLocale } from '../utils/locale';
import { getPackageJsonMetadata, resolveSiteURL } from '../utils/meta';
import { findLocaleFolder } from '../utils/pages';

const log = logger.withTag('shadcn-docs');

type I18nLocaleInput = string | { code: string; name?: string; language?: string; dir?: 'ltr' | 'rtl' };
interface ShadcnDocsI18nOptions {
  locales?: I18nLocaleInput[];
  defaultLocale?: string;
  strategy?: 'prefix_except_default' | 'prefix' | 'prefix_and_default' | 'no_prefix';
  bundle?: Record<string, unknown>;
}
interface ShadcnDocsMcpOptions {
  route?: string;
  enabled?: boolean;
  name?: string;
  browserRedirect?: string;
}
interface RegisterI18nModuleOptions {
  langDir: string;
  locales: Array<{ code: string; name: string; language: string; file: string; dir?: 'ltr' | 'rtl' }>;
}

export default defineNuxtModule({
  meta: {
    name: 'shadcn-docs:config',
  },
  async setup(_options, nuxt) {
    const { resolve } = createResolver(import.meta.url);
    const layerRoot = resolve('..');
    const dir = nuxt.options.rootDir;
    const isLayerStandalone = dir === layerRoot;

    const url = resolveSiteURL(nuxt.options.site);
    const meta = await getPackageJsonMetadata(dir);
    const gitInfo = await getLocalGitInfo(dir) || getGitEnv();
    const siteName = (typeof nuxt.options.site === 'object' && nuxt.options.site?.name) || meta.name || gitInfo?.name || '';
    const resolvedDomain = url || (isLayerStandalone ? 'https://shadcn-docs-nuxt.vercel.app' : undefined);

    nuxt.options.llms = defu(nuxt.options.llms, {
      domain: resolvedDomain,
      title: siteName,
      description: meta.description || '',
      full: {
        title: siteName,
        description: meta.description || '',
      },
    });

    nuxt.options.site = defu(nuxt.options.site, {
      url: resolvedDomain,
      name: siteName,
      debug: false,
    }) as typeof nuxt.options.site;

    nuxt.options.appConfig.header = defu(nuxt.options.appConfig.header, {
      title: siteName,
    });

    nuxt.options.appConfig.seo = defu(nuxt.options.appConfig.seo, {
      titleTemplate: siteName ? `%s - ${siteName}` : '%s',
      title: siteName,
      description: meta.description || '',
    });

    const existingShadcnDocs = nuxt.options.runtimeConfig.public.shadcnDocs as Partial<{
      version: string;
      filteredLocales: Array<{ code: string; name?: string; language?: string; dir?: 'ltr' | 'rtl'; contentDir?: string }>;
      defaultLocale?: string;
      i18nStrategy?: string;
    }> | undefined;

    // `@nuxt/content` registers `components/content/` without `global: true`, which shadows
    // `@nuxtjs/mdc`'s globally registered prose components. Keep `Prose*` components registered
    // as lazy globals (`global: true`) so `<MDC>` (e.g. footer credits, banner, user snippets)
    // resolves `ProseP`/`ProseA`/etc. without bloating the entry bundle.
    nuxt.hook('components:extend', (components) => {
      for (const component of components) {
        if (component.pascalName.startsWith('Prose') && !component.global) {
          component.global = true;
        }
      }
    });

    nuxt.options.runtimeConfig.public.shadcnDocs = {
      version: existingShadcnDocs?.version || meta.version || '0.0.0',
      filteredLocales: existingShadcnDocs?.filteredLocales || [],
      ...(existingShadcnDocs?.defaultLocale ? { defaultLocale: existingShadcnDocs.defaultLocale } : {}),
      ...(existingShadcnDocs?.i18nStrategy ? { i18nStrategy: existingShadcnDocs.i18nStrategy } : {}),
    };

    if ((nuxt.options.appConfig.github as unknown) !== false) {
      nuxt.options.appConfig.github = defu(nuxt.options.appConfig.github, {
        owner: gitInfo?.owner || '',
        name: gitInfo?.name || '',
        url: gitInfo?.url || '',
        branch: getGitBranch(),
      });
    }

    /*
     * MCP route exposure for client components (header copy/MCP dropdown)
     */
    const rawMcpOptions = (nuxt.options as typeof nuxt.options & { mcp?: false | ShadcnDocsMcpOptions }).mcp;
    const mcpOptions = rawMcpOptions || undefined;
    const mcpEnabled = rawMcpOptions !== false && mcpOptions?.enabled !== false;
    const mcpRoute = mcpOptions?.route || '/mcp';

    nuxt.options.runtimeConfig.public.mcp = defu(
      nuxt.options.runtimeConfig.public.mcp as ShadcnDocsMcpOptions | undefined,
      { route: mcpRoute },
    );

    /*
     * Agent discovery defaults (`nuxt-agent-discovery`)
     */
    const typedNuxtOptions = nuxt.options as typeof nuxt.options & {
      agentDiscovery?: AgentDiscoveryOptions;
      i18n?: false | ShadcnDocsI18nOptions;
    };

    typedNuxtOptions.agentDiscovery = defu(typedNuxtOptions.agentDiscovery, {
      markdownFormat: 'markdown/html',
      discovery: {
        mcpServerCard: !mcpEnabled
          ? false
          : {
              endpoint: mcpRoute,
              name: mcpOptions?.name || siteName,
              ...(mcpOptions?.browserRedirect && mcpOptions.browserRedirect !== '/'
                ? { documentation: mcpOptions.browserRedirect }
                : {}),
            },
        links: [
          {
            href: '/openapi.json',
            rel: 'service-desc',
            type: 'application/vnd.oai.openapi+json',
            title: 'OpenAPI document: every route this site serves to agents',
            anchor: '/',
          },
        ],
      },
    }) as AgentDiscoveryOptions;

    /*
     * Forced color mode from appConfig.docs.colorMode
     */
    const forcedColorMode = (nuxt.options.appConfig.docs as Record<string, unknown> | undefined)?.colorMode as string | undefined;
    if (forcedColorMode === 'light' || forcedColorMode === 'dark') {
      nuxt.options.colorMode = defu(
        { preference: forcedColorMode, fallback: forcedColorMode },
        nuxt.options.colorMode || {},
      ) as typeof nuxt.options.colorMode;
    }

    /*
     * Conditional i18n setup (only installed when consumer configures `i18n.locales`).
     * Preserves the consumer's strategy, defaulting to `prefix_except_default`.
     */
    const i18nOptions = typedNuxtOptions.i18n as false | ShadcnDocsI18nOptions | undefined;
    if (i18nOptions && typeof i18nOptions === 'object' && i18nOptions.locales?.length) {
      const langDir = resolve('../i18n/locales');
      const localeFileNames = existsSync(langDir) ? readdirSync(langDir) : [];
      const rawLocales: I18nLocaleInput[] = i18nOptions.locales;

      const normalizeLocaleEntry = (locale: I18nLocaleInput) => {
        const rawCode = typeof locale === 'string' ? locale : locale.code;
        const base: { name?: string; language?: string; dir?: 'ltr' | 'rtl' } = typeof locale === 'string'
          ? { name: rawCode, language: rawCode }
          : locale;
        const code = normalizeLocale(rawCode);

        return {
          ...base,
          code,
          language: base.language || rawCode,
          dir: base.dir || getLocaleDir(code),
        };
      };

      const normalizedLocales = rawLocales.map(normalizeLocaleEntry);
      const renamedCodes = rawLocales
        .map(locale => typeof locale === 'string' ? locale : locale.code)
        .filter(code => code !== normalizeLocale(code));

      if (renamedCodes.length) {
        log.info(`Locale codes are lowercased in URLs: ${renamedCodes.map(code => `${code} → ${normalizeLocale(code)}`).join(', ')}.`);
      }

      const filteredLocales = normalizedLocales.flatMap((locale) => {
        const localeFile = findLocaleFile(locale.code, localeFileNames);
        const contentFolder = findLocaleFolder(dir, locale.code);

        if (!localeFile) {
          log.warn(`Locale file not found: ${locale.code}.json — skipping locale "${locale.code}"`);
        }
        if (!contentFolder) {
          log.warn(`Content folder not found: content/${locale.code}/ — skipping locale "${locale.code}"`);
        }

        return localeFile && contentFolder ? [{ ...locale, contentDir: contentFolder }] : [];
      });

      const resolvedStrategy = i18nOptions.strategy || 'prefix_except_default';
      const resolvedDefaultLocale = i18nOptions.defaultLocale
        ? normalizeLocale(i18nOptions.defaultLocale)
        : normalizedLocales[0]?.code;

      typedNuxtOptions.i18n = {
        ...i18nOptions,
        locales: normalizedLocales,
        defaultLocale: resolvedDefaultLocale,
        strategy: resolvedStrategy,
        // Drop unused `<i18n-t>`/`<i18n-n>`/`<i18n-d>` global components while
        // keeping the message compiler so JSON locale messages interpolate on the client.
        bundle: defu(i18nOptions.bundle, {
          fullInstall: false,
        }),
        // The URL decides the locale. With an unprefixed default locale, browser/cookie
        // detection would switch prerendered pages like `/` to another locale while
        // hydrating (a mismatch) without changing the URL.
        ...(resolvedStrategy !== 'prefix' && !('detectBrowserLanguage' in i18nOptions)
          ? { detectBrowserLanguage: false as const }
          : {}),
      };

      // `@nuxtjs/i18n` inspects each layer's own config in addition to merged options
      for (const layer of nuxt.options._layers) {
        const layerI18n = (layer.config as { i18n?: ShadcnDocsI18nOptions }).i18n;
        if (layerI18n?.locales) {
          layerI18n.locales = layerI18n.locales.map(normalizeLocaleEntry);
          if (layerI18n.defaultLocale) {
            layerI18n.defaultLocale = normalizeLocale(layerI18n.defaultLocale);
          }
          if (!layerI18n.strategy) {
            layerI18n.strategy = resolvedStrategy;
          }
        }
      }

      nuxt.options.runtimeConfig.public.shadcnDocs = {
        ...nuxt.options.runtimeConfig.public.shadcnDocs,
        filteredLocales,
        defaultLocale: resolvedDefaultLocale,
        i18nStrategy: resolvedStrategy,
      };

      typedNuxtOptions.agentDiscovery = defu(typedNuxtOptions.agentDiscovery, {
        sitemap: {
          markdown: {
            labels: Object.fromEntries(filteredLocales.map(locale => [
              locale.code,
              locale.name || locale.code,
            ])),
          },
        },
      }) as AgentDiscoveryOptions;

      const hookI18n = nuxt.hook as unknown as (
        name: 'i18n:registerModule',
        callback: (register: (options: RegisterI18nModuleOptions) => void) => void,
      ) => void;

      hookI18n('i18n:registerModule', (register) => {
        const locales = filteredLocales.flatMap((locale) => {
          const file = findLocaleFile(locale.code, localeFileNames);
          return file
            ? [{
                code: locale.code,
                name: locale.name || locale.code,
                language: locale.language || locale.code,
                dir: locale.dir,
                file,
              }]
            : [];
        });

        register({
          langDir,
          locales,
        });
      });

      addPlugin(resolve('./runtime/i18n-redirect'));

      if (!hasNuxtModule('@nuxtjs/i18n')) {
        await installModule('@nuxtjs/i18n');
      }
    } else {
      addPlugin(resolve('./runtime/i18n-fallback'));
    }
  },
});
