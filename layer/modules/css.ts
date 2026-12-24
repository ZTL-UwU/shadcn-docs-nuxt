import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { addTemplate, createResolver, defineNuxtModule, logger } from '@nuxt/kit';
import { resolve } from 'pathe';

const log = logger.withTag('shadcn-docs');

/**
 * Builds `#build/shadcn-docs.css`, the single stylesheet entry of the layer.
 *
 * - `app/assets/css/theme.css` holds the Tailwind v4 import, `tw-animate-css`,
 *   vendored `shadcn-vue.css`, `@theme inline`, and preset OKLCH tokens.
 * - `app/assets/css/docs.css` holds docs layout variables, `[data-theme]`
 *   scaffolding, Shiki dark-mode rules, and prose helpers so `shadcn-vue add`
 *   never overwrites them.
 * - Absolute `@source` directives ensure Tailwind scans the layer and consumer
 *   content/config even when installed from `node_modules` under pnpm.
 */
export default defineNuxtModule({
  meta: {
    name: 'shadcn-docs:css',
  },
  async setup(_options, nuxt) {
    const { resolve: resolveLayer } = createResolver(import.meta.url);

    const themeCss = resolveLayer('../app/assets/css/theme.css');
    const docsCss = resolveLayer('../app/assets/css/docs.css');
    const appConfigPath = resolve(nuxt.options.srcDir, 'app.config.ts');

    const sources = [
      `${resolveLayer('../app')}/**/*`,
      `${resolve(nuxt.options.rootDir, 'content')}/**/*`,
    ];

    if (existsSync(appConfigPath)) {
      sources.push(appConfigPath);
    }

    // Without an `app/` directory, srcDir is the root itself, which would pull in node_modules.
    if (resolve(nuxt.options.srcDir) !== resolve(nuxt.options.rootDir)) {
      sources.push(`${nuxt.options.srcDir}/**/*`);
    }

    // Support optional consumer CSS at `app/app.css` or `app/assets/css/main.css`
    const candidateUserCss = [
      resolve(nuxt.options.srcDir, 'app.css'),
      resolve(nuxt.options.srcDir, 'assets/css/main.css'),
    ];
    let userCssPath: string | null = null;
    for (const candidate of candidateUserCss) {
      if (existsSync(candidate)) {
        userCssPath = candidate;
        const content = await readFile(candidate, 'utf-8');
        if (content.includes('@import "tailwindcss"') || content.includes('@import \'tailwindcss\'')) {
          nuxt.hook('modules:done', () => {
            log.warn(`\`${candidate}\` contains \`@import "tailwindcss"\`; consider removing it to avoid duplicate CSS.`);
          });
        }
        break;
      }
    }

    // The file is looked up once at startup, so creating or deleting it needs a restart.
    if (nuxt.options.dev) {
      nuxt.hook('builder:watch', (event, path) => {
        if ((event === 'add' || event === 'unlink') && candidateUserCss.includes(resolve(nuxt.options.srcDir, path))) {
          return nuxt.callHook('restart');
        }
      });
    }

    const template = addTemplate({
      filename: 'shadcn-docs.css',
      write: true,
      getContents: () => [
        `@import ${JSON.stringify(themeCss)};`,
        `@import ${JSON.stringify(docsCss)};`,
        `@import ${JSON.stringify(resolveLayer('../app/assets/css/themes.css'))};`,
        '',
        ...sources.map(source => `@source ${JSON.stringify(source)};`),
        // Server-only Takumi OG templates carry large fixed pixel utilities never rendered in the browser.
        `@source not ${JSON.stringify(resolveLayer('../app/components/OgImage'))};`,
        ...(userCssPath ? ['', `@import ${JSON.stringify(userCssPath)};`] : []),
        '',
      ].join('\n'),
    });

    if (Array.isArray(nuxt.options.css)) {
      nuxt.options.css.unshift(template.dst);
    }

    // Filter noisy Vite sourcemap warnings from Tailwind v4 / Nuxt preload polyfill
    const sourcemapWarnIgnore = ['@tailwindcss/vite:generate:build', 'nuxt:module-preload-polyfill'];
    nuxt.hook('vite:extendConfig', (config) => {
      const customLogger = config.customLogger;
      if (!customLogger) {
        return;
      }
      const originalWarn = customLogger.warn.bind(customLogger);
      customLogger.warn = (msg, options) => {
        if (sourcemapWarnIgnore.some(pattern => msg.includes(pattern))) {
          return;
        }
        originalWarn(msg, options);
      };
    });
  },
});
