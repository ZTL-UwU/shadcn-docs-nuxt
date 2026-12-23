import type { ModuleOptions as AgentDiscoveryOptions } from 'nuxt-agent-discovery';
import type { Nuxt } from 'nuxt/schema';
import type { ShadcnDocsPublicRuntimeConfig } from '../index';
import type { ShadcnDocsI18nOptions } from '../utils/locale';
import { existsSync, readdirSync } from 'node:fs';
import process from 'node:process';
import { addPlugin, createResolver, defineNuxtModule, hasNuxtModule, installModule, logger } from '@nuxt/kit';
import { defu } from 'defu';
import { joinURL, withoutTrailingSlash } from 'ufo';
import { getGitBranch, getGitEnv, getLocalGitInfo } from '../utils/git';
import { findLocaleFile, normalizeLocale, normalizeLocaleEntry, resolveI18nOptions } from '../utils/locale';
import { getPackageJsonMetadata, resolveSiteURL } from '../utils/meta';
import { findLocaleFolder } from '../utils/pages';

const log = logger.withTag('shadcn-docs');

interface ShadcnDocsMcpOptions {
  route?: string;
  enabled?: boolean;
  name?: string;
  version?: string;
  browserRedirect?: string;
}
interface RegisterI18nModuleOptions {
  langDir: string;
  locales: Array<{ code: string; name: string; language: string; file: string; dir?: 'ltr' | 'rtl' }>;
}

function isStaticBuild(nuxt: Nuxt): boolean {
  const preset = process.env.NITRO_PRESET || process.env.SERVER_PRESET || nuxt.options.nitro.preset;
  const isGenerate = (nuxt.options as { _generate?: boolean })._generate === true;
  return !nuxt.options.dev
    && !nuxt.options._prepare
    && (!!nuxt.options.nitro.static || isGenerate || /^(?:static|(?:github|gitlab)[-_]pages)$/.test(String(preset)));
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

    const staticBuild = isStaticBuild(nuxt);

    let url = resolveSiteURL(nuxt.options.site);
    if (!url && !isLayerStandalone && staticBuild) {
      // The sitemap cannot be prerendered without a URL and would fail the whole build.
      url = 'http://localhost:3000';
      log.warn(`No site URL found, so links in the sitemap, OG images and \`llms.txt\` point to ${url}. Set \`site.url\` in nuxt.config.ts or NUXT_SITE_URL before you deploy.`);
    }
    const meta = await getPackageJsonMetadata(dir);
    const gitInfo = await getLocalGitInfo(dir) || getGitEnv();
    const siteName = (typeof nuxt.options.site === 'object' && nuxt.options.site?.name) || meta.name || gitInfo?.name || '';
    const resolvedDomain = url || (isLayerStandalone ? 'https://shadcn-docs-nuxt.vercel.app' : undefined);
    const rawBaseURL = nuxt.options.app?.baseURL || '/';
    const normalizedBaseURL = rawBaseURL === '/' ? '' : withoutTrailingSlash(rawBaseURL);

    // Nuxt SEO modules (`@nuxtjs/sitemap`, `nuxt-og-image`, `nuxt-agent-discovery`)
    // append `app.baseURL` to `site.url` automatically. Strip a matching trailing
    // subpath from `site.url` so configuring both `site.url: 'https://host/docs'`
    // and `app.baseURL: '/docs/'` never produces `/docs/docs/...`, while giving
    // `nuxt-llms` the full domain + subpath for its `llms-full.txt` link.
    const siteUrl = resolvedDomain && normalizedBaseURL && withoutTrailingSlash(resolvedDomain).endsWith(normalizedBaseURL)
      ? withoutTrailingSlash(resolvedDomain).slice(0, -normalizedBaseURL.length)
      : resolvedDomain;
    const llmsDomain = siteUrl && withoutTrailingSlash(joinURL(siteUrl, rawBaseURL));

    nuxt.options.llms = defu(nuxt.options.llms, {
      // `nuxt-llms` links `llms-full.txt` from the domain and knows nothing of a subpath.
      domain: llmsDomain,
      title: siteName,
      description: meta.description || '',
      full: {
        title: siteName,
        description: meta.description || '',
      },
    });

    nuxt.options.site = defu(nuxt.options.site, {
      url: siteUrl,
      name: siteName,
      debug: false,
    }) as typeof nuxt.options.site;
    if (siteUrl && url) {
      (nuxt.options.site as { url?: string }).url = siteUrl;
    }

    // `@nuxtjs/robots` logs an error when generating `robots.txt` under a non-root baseURL.
    if (normalizedBaseURL) {
      nuxt.options.robots = defu(nuxt.options.robots, {
        robotsTxt: false,
      }) as typeof nuxt.options.robots;
    }

    nuxt.options.appConfig.header = defu(nuxt.options.appConfig.header, {
      title: siteName,
    });

    nuxt.options.appConfig.seo = defu(nuxt.options.appConfig.seo, {
      titleTemplate: siteName ? `%s - ${siteName}` : '%s',
      title: siteName,
      description: meta.description || '',
    });

    const existingShadcnDocs = nuxt.options.runtimeConfig.public.shadcnDocs as Partial<ShadcnDocsPublicRuntimeConfig> | undefined;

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
        branch: getGitBranch(dir),
      });
    }

    /*
     * MCP route exposure for client components (header copy/MCP dropdown).
     * Empty when the server is off or on static `nuxt generate` builds where
     * `/mcp` cannot run, which hides the menu item and omits dead discovery metadata.
     */
    const rawMcpOptions = (nuxt.options as typeof nuxt.options & { mcp?: false | ShadcnDocsMcpOptions }).mcp;
    const mcpOptions = rawMcpOptions || undefined;
    const mcpEnabled = !staticBuild && rawMcpOptions !== false && mcpOptions?.enabled !== false;
    const mcpRoute = mcpOptions?.route || '/mcp';

    if (mcpEnabled) {
      (nuxt.options as typeof nuxt.options & { mcp?: ShadcnDocsMcpOptions }).mcp = defu(mcpOptions, {
        name: siteName || 'docs',
        version: meta.version || '1.0.0',
      });
    }

    nuxt.options.runtimeConfig.public.mcp = defu(
      mcpEnabled ? undefined : { route: '' },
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
      // Keep internal Nitro/layer APIs (`/api/_*`, `/api/__sitemap__/*`) excluded
      // without hiding documentation sections authored under `/api/**`.
      ...(typedNuxtOptions.agentDiscovery?.excludePrefixes
        ? {}
        : { excludePrefixes: { replace: ['/_', '/api/_', '/mcp/', '/.well-known/'] } }),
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
    const i18n = resolveI18nOptions(nuxt.options);
    if (i18n.enabled && i18n.raw) {
      const langDir = resolve('../i18n/locales');
      const localeFileNames = existsSync(langDir) ? readdirSync(langDir) : [];
      const rawLocales = i18n.raw.locales ?? [];
      const normalizedLocales = i18n.locales;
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

      const activeLocales = filteredLocales.length > 0
        ? filteredLocales.map(({ contentDir: _, ...locale }) => locale)
        : normalizedLocales;
      const activeDefaultLocale = activeLocales.some(locale => locale.code === i18n.defaultLocale)
        ? i18n.defaultLocale
        : activeLocales[0]?.code;

      typedNuxtOptions.i18n = {
        ...i18n.raw,
        locales: activeLocales,
        defaultLocale: activeDefaultLocale,
        strategy: i18n.strategy,
        // Drop unused `<i18n-t>`/`<i18n-n>`/`<i18n-d>` global components while
        // keeping the message compiler so JSON locale messages interpolate on the client.
        bundle: defu(i18n.raw.bundle, {
          fullInstall: false,
        }),
        // The URL decides the locale. With an unprefixed default locale, browser/cookie
        // detection would switch prerendered pages like `/` to another locale while
        // hydrating (a mismatch) without changing the URL.
        ...(i18n.strategy !== 'prefix' && !('detectBrowserLanguage' in i18n.raw)
          ? { detectBrowserLanguage: false as const }
          : {}),
      };

      // `@nuxtjs/i18n` inspects each layer's own config in addition to merged options
      for (const layer of nuxt.options._layers) {
        const layerI18n = (layer.config as { i18n?: ShadcnDocsI18nOptions }).i18n;
        if (layerI18n?.locales) {
          layerI18n.locales = layerI18n.locales
            .map(normalizeLocaleEntry)
            .filter(locale => activeLocales.some(active => active.code === locale.code));
          if (layerI18n.defaultLocale) {
            const normalizedDefault = normalizeLocale(layerI18n.defaultLocale);
            layerI18n.defaultLocale = activeLocales.some(active => active.code === normalizedDefault)
              ? normalizedDefault
              : activeDefaultLocale;
          }
          if (!layerI18n.strategy) {
            layerI18n.strategy = i18n.strategy;
          }
        }
      }

      nuxt.options.runtimeConfig.public.shadcnDocs = {
        ...nuxt.options.runtimeConfig.public.shadcnDocs,
        filteredLocales,
        defaultLocale: activeDefaultLocale,
        i18nStrategy: i18n.strategy,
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
