import { existsSync } from 'node:fs';
import { addTemplate, createResolver, defineNuxtModule } from '@nuxt/kit';
import { resolve } from 'pathe';

/**
 * Builds `#build/shadcn-docs.css`, the single stylesheet entry of the layer.
 *
 * `app/assets/css/theme.css` is the file the shadcn-vue CLI manages (it imports
 * Tailwind and holds the tokens). Tailwind only scans the consumer's root by
 * default, so the layer sources, the consumer's content and its app directory
 * are added here with absolute `@source` paths.
 */
export default defineNuxtModule({
  meta: {
    name: 'shadcn-docs:css',
  },
  setup(_options, nuxt) {
    const { resolve: resolveLayer } = createResolver(import.meta.url);
    const toPosix = (path: string) => path.replace(/\\/g, '/');

    const theme = resolveLayer('../app/assets/css/theme.css');
    const sources = [
      `${resolveLayer('../app')}/**/*`,
      `${resolve(nuxt.options.rootDir, 'content')}/**/*`,
    ];
    // Without an `app/` directory, srcDir is the root itself, which would pull in node_modules.
    if (resolve(nuxt.options.srcDir) !== resolve(nuxt.options.rootDir)) {
      sources.push(`${nuxt.options.srcDir}/**/*`);
    }
    const userCss = resolve(nuxt.options.srcDir, 'app.css');

    const template = addTemplate({
      filename: 'shadcn-docs.css',
      write: true,
      getContents: () => [
        `@import ${JSON.stringify(toPosix(theme))};`,
        '',
        ...sources.map(source => `@source ${JSON.stringify(toPosix(source))};`),
        ...(existsSync(userCss) ? ['', `@import ${JSON.stringify(toPosix(userCss))};`] : []),
        '',
      ].join('\n'),
    });

    nuxt.options.css.unshift(template.dst);
  },
});
