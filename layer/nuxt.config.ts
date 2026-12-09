import { createResolver, extendViteConfig } from '@nuxt/kit';
import tailwindcss from '@tailwindcss/vite';
import { defineNuxtConfig } from 'nuxt/config';

const { resolve } = createResolver(import.meta.url);

export default defineNuxtConfig({
  modules: [
    resolve('./modules/i18n'),
    resolve('./modules/css'),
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
      if (nuxt.options.rootDir === resolve('.'))
        return;
      nuxt.hook('modules:done', () => {
        extendViteConfig((config) => {
          const include = config.optimizeDeps?.include;
          if (!include)
            return;
          config.optimizeDeps!.include = include.map(id => /^@nuxt(?:js)?\/(?:content|mdc) > /.test(id) ? `shadcn-docs-nuxt > ${id}` : id);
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
        highlight: {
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
    clientBundle: {
      scan: true,
    },
  },

  ogImage: {
    zeroRuntime: true,
  },

  robots: {
    groups: [{ userAgent: '*', allow: '/' }],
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
  },

  compatibilityDate: '2026-12-01',
});
