import type { Nuxt } from 'nuxt/schema';
import process from 'node:process';

/** Whether the build output has no server: `nuxt generate` or a static hosting preset. */
export function isStaticBuild(nuxt: Nuxt): boolean {
  if (nuxt.options.dev || nuxt.options._prepare) {
    return false;
  }
  const preset = process.env.NITRO_PRESET || process.env.SERVER_PRESET || nuxt.options.nitro.preset;
  return !!nuxt.options.nitro.static
    || (nuxt.options as { _generate?: boolean })._generate === true
    || /^(?:static|(?:github|gitlab)[-_]pages)$/.test(String(preset));
}
