import { createResolver, extendViteConfig, useNuxt } from '@nuxt/kit';
import tailwindcss from '@tailwindcss/vite';
import { defineNuxtConfig } from 'nuxt/config';
import { join } from 'pathe';
import { isStaticBuild } from './utils/build';
import { getLocaleKey, getLocaleRedirect, localeUsesPrefix, resolveI18nOptions } from './utils/locale';

const { resolve } = createResolver(import.meta.url);

export default defineNuxtConfig({
  modules: [
    resolve('./modules/config'),
    resolve('./modules/routing'),
    resolve('./modules/css'),
    resolve('./modules/studio'),
    resolve('./modules/ogFonts'),
    '@nuxt/content',
    '@nuxtjs/color-mode',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@vueuse/nuxt',
    'shadcn-nuxt',
    'nuxt-agent-discovery',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    '@nuxtjs/mcp-toolkit',
    'nuxt-schema-org',
    'nuxt-og-image',
    'nuxt-llms',
    (_options, nuxt) => {
      // Modules list nested deps as `@nuxtjs/mdc > remark-gfm`. Consumers only see the
      // layer, so prefix them with it or Vite cannot pre-bundle them under pnpm.
      // Runs after `modules:done` so the entries `@nuxtjs/mdc` adds are covered too.
      if (nuxt.options.rootDir === resolve('.')) {
        return;
      }
      nuxt.hook('modules:done', () => {
        extendViteConfig((config) => {
          config.optimizeDeps ||= {};
          // Vite's scan misses this generated file, so it found the Shiki languages and themes
          // on the first page load and told every new user to pre-bundle them.
          config.optimizeDeps.entries = [config.optimizeDeps.entries ?? [], join(nuxt.options.buildDir, 'mdc-highlighter.mjs')].flat();
          config.optimizeDeps.include = config.optimizeDeps.include?.map(id => /^@nuxt(?:js)?\/(?:content|mdc) > /.test(id) ? `shadcn-docs-nuxt > ${id}` : id);
        });
      });
    },
  ],

  // Layer code imports through this alias, never through `@/` or `~/`,
  // which point at the consumer's app once the layer is extended.
  alias: {
    '#shadcn-docs': resolve('./app'),
  },

  colorMode: {
    classSuffix: '',
  },

  content: {
    experimental: {
      sqliteConnector: 'native',
    },
    build: {
      markdown: {
        toc: {
          depth: 3,
          searchDepth: 3,
        },
        highlight: {
          theme: {
            default: 'github-light-default',
            dark: 'github-dark',
          },
          langs: ['bash', 'diff', 'json', 'js', 'ts', 'html', 'css', 'vue', 'shell', 'mdc', 'md', 'yaml'],
        },
        remarkPlugins: {
          // Drop the `<p>` wrapper around a component's lone text slot.
          'remark-mdc': {
            options: {
              autoUnwrap: true,
            },
          },
        },
      },
    },
    renderer: {
      // P2B: `:icon{name}` renders SmartIcon (Iconify name, emoji or image URL);
      // `kbd` is a native tag, so `:kbd{value}` needs an explicit mapping.
      alias: {
        icon: 'smart-icon',
        kbd: 'prose-kbd',
      },
      anchorLinks: {
        h2: true,
        h3: true,
        h4: true,
      },
    },
  },

  mdc: {
    highlight: {
      shikiEngine: 'javascript',
    },
  },

  shadcn: {
    prefix: 'Ui',
    // Absolute, so it resolves to the layer and not to the consumer's root.
    componentDir: resolve('./app/components/ui'),
  },

  icon: {
    // Emit the icon CSS in Tailwind's `base` layer so utilities such as
    // `size-4` or `hidden` on `<Icon>` win over its `width/height: 1em`.
    cssLayer: 'base',
    clientBundle: {
      scan: true,
    },
  },

  fonts: {
    families: [
      // Hoist only Inter's variable range into `<head>` for fast font discovery;
      // Noto Sans SC is resolved on demand (e.g. by `nuxt-og-image` for CJK cards)
      // without inlining 200 KB of unused `@font-face` rules into every page's HTML.
      { name: 'Inter', weights: ['400 700'], global: true },
      { name: 'Noto Sans SC', weights: [400, 700] },
    ],
  },

  mcp: {
    llms: false,
  },

  ogImage: {
    zeroRuntime: true,
  },

  robots: {
    groups: [{ userAgent: '*', allow: '/' }],
  },

  sitemap: {
    // Content is the single source of truth so pages with `sitemap: false` stay excluded
    // and `/sitemap.xml` serves every locale's real pages directly without fabricating missing translations.
    autoI18n: false,
    excludeAppSources: true,
    sources: ['/api/__sitemap__/urls'],
  },

  nitro: {
    compressPublicAssets: {
      gzip: true,
      brotli: false,
    },
    prerender: {
      crawlLinks: true,
      failOnError: false,
      // Keep subfolder index files (`<route>/index.html`) so Nitro's node-server
      // serves prerendered HTML (including `zeroRuntime` OG meta tags) directly.
      autoSubfolderIndex: true,
    },
    externals: {
      external: ['yaml'],
    },
  },

  hooks: {
    // Mermaid (~2 MB with its layout engines) loads only when a diagram scrolls into view.
    // Skip Nuxt's default prefetch hint so pages without diagrams never request it.
    'build:manifest': (manifest) => {
      const visited = new Set<string>();
      const skipPrefetch = (key: string) => {
        const chunk = manifest[key];
        if (!chunk || visited.has(key)) {
          return;
        }
        visited.add(key);
        chunk.prefetch = false;
        for (const dependency of [...(chunk.imports ?? []), ...(chunk.dynamicImports ?? [])]) {
          skipPrefetch(dependency);
        }
      };
      for (const key of Object.keys(manifest)) {
        if (/\/mermaid\/dist\/|\/@sqlite\.org\/sqlite-wasm\//.test(key)) {
          skipPrefetch(key);
        }
      }
    },
    'nitro:config': (nitroConfig) => {
      const nuxt = useNuxt();
      const i18n = resolveI18nOptions(nuxt.options);
      const filteredLocales = nuxt.options.runtimeConfig.public.shadcnDocs?.filteredLocales;
      const activeCodes = filteredLocales?.length
        ? filteredLocales.map(locale => locale.code)
        : i18n.codes;

      const routes: string[] = [];
      nitroConfig.prerender = nitroConfig.prerender || {};

      if (!i18n.enabled) {
        routes.push('/');
      } else {
        for (const code of activeCodes) {
          routes.push(localeUsesPrefix(code, i18n.defaultLocale, i18n.strategy) ? `/${code}` : '/');
        }

        nitroConfig.prerender.ignore = nitroConfig.prerender.ignore || [];
        nitroConfig.prerender.ignore.push(path => !!getLocaleRedirect(path, activeCodes, i18n.defaultLocale, i18n.strategy));

        // On Node/SSR deployments under `prefix` strategy, keep `/` dynamic so
        // cookie and `Accept-Language` redirects run per request instead of serving
        // a prerendered static redirect HTML file.
        if (i18n.strategy === 'prefix' && !isStaticBuild(nuxt)) {
          nitroConfig.prerender.ignore.push(path => path === '/');
        }
      }

      nitroConfig.prerender.routes = nitroConfig.prerender.routes || [];
      nitroConfig.prerender.routes.push(...new Set(routes));
      nitroConfig.prerender.routes.push('/openapi.json');

      const agentDiscovery = (nuxt.options as typeof nuxt.options & {
        agentDiscovery?: { discovery?: { apiCatalog?: boolean } };
      }).agentDiscovery;
      if (agentDiscovery?.discovery?.apiCatalog !== false) {
        nitroConfig.prerender.routes.push('/.well-known/api-catalog');
      }

      const searchConfig = nuxt.options.appConfig.search as { enable?: boolean } | undefined;
      if (searchConfig?.enable !== false) {
        const docsCollections = filteredLocales?.length
          ? filteredLocales.map(locale => `docs_${getLocaleKey(locale.code)}`)
          : i18n.enabled
            ? i18n.codes.map(code => `docs_${getLocaleKey(code)}`)
            : ['docs'];

        for (const collection of new Set(docsCollections)) {
          nitroConfig.prerender.routes.push(`/api/_shadcn-docs/search/${collection}/sections.json`);
        }
      }
    },
  },

  experimental: {
    asyncContext: true,
  },

  // With isolated installs (pnpm), consumers cannot resolve the layer's own
  // dependencies. Look them up in the layer too, and hoist `@nuxt/content`
  // so the generated collection types augment the copy the layer uses.
  modulesDir: [resolve('./node_modules')],
  typescript: {
    hoist: ['@nuxt/content'],
  },

  vite: {
    plugins: [tailwindcss()],
    // Mermaid is a single 1.5 MB chunk. It is only loaded on pages with a diagram, so
    // Vite's advice to split it is no help to the person building their docs.
    build: { chunkSizeWarningLimit: 1600 },
  },

  compatibilityDate: '2026-12-01',
});
