import { rm } from 'node:fs/promises';
import { defineNuxtModule } from '@nuxt/kit';
import { join } from 'pathe';

const fontsBase = '/_og-static-fonts';

/**
 * `nuxt-og-image` publishes the full TTFs it draws cards with, about 65 MB for
 * Noto Sans SC. With `zeroRuntime` every card is drawn while prerendering, so no
 * visitor ever requests them. They arrive twice, once as a Nitro public asset and
 * once copied by hand, and both happen after prerendering.
 */
export default defineNuxtModule({
  meta: {
    name: 'shadcn-docs-og-fonts',
  },
  setup(_options, nuxt) {
    // After every module, so the cleanup runs behind the hook that copies the fonts.
    nuxt.hook('modules:done', () => {
      const { ogImage } = nuxt.options as { ogImage?: { zeroRuntime?: boolean } | false };
      if (nuxt.options.dev || !ogImage || !ogImage.zeroRuntime) {
        return;
      }
      nuxt.hook('nitro:init', (nitro) => {
        nitro.hooks.hook('prerender:done', () => {
          nitro.options.publicAssets = nitro.options.publicAssets.filter(asset => !asset.baseURL?.endsWith(fontsBase));
        });
      });
      nuxt.hook('nitro:build:public-assets', async (nitro) => {
        await rm(join(nitro.options.output.publicDir, fontsBase), { recursive: true, force: true });
      });
    });
  },
});
