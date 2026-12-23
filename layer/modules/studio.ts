import { createResolver, defineNuxtModule, hasNuxtModule } from '@nuxt/kit';
import { defu } from 'defu';

interface StudioOptions {
  editor?: {
    components?: {
      include?: string[];
      exclude?: string[];
    };
  };
}

/** Rendered by other components or by Markdown syntax, so there is nothing to insert by hand. */
const internalComponents = [
  'Prose*',
  '*Takumi',
  'Alert',
  'BlogPostCard',
  'CodeCopy',
  'HeroActions',
  'HeroAnnouncement',
  'MermaidRenderer',
  'SmartIcon',
];

/**
 * Nuxt Studio's insert menu lists globally registered components, and Nuxt Content only
 * registers the ones a site already uses. When Studio is installed, offer every MDC component.
 */
export default defineNuxtModule({
  meta: {
    name: 'shadcn-docs:studio',
  },
  setup(_options, nuxt) {
    if (!hasNuxtModule('nuxt-studio', nuxt)) {
      return;
    }

    const { resolve } = createResolver(import.meta.url);
    const contentComponentsDir = resolve('../app/components/content');

    const nuxtOptions = nuxt.options as typeof nuxt.options & { studio?: StudioOptions };
    nuxtOptions.studio = defu(nuxtOptions.studio, {
      editor: {
        components: {
          exclude: internalComponents,
        },
      },
    });

    nuxt.hook('components:extend', (components) => {
      for (const component of components) {
        if (component.filePath.startsWith(`${contentComponentsDir}/`) && !component.global) {
          component.global = true;
        }
      }
    });
  },
});
