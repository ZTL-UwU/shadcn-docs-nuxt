import process from 'node:process';

type RuntimeConfig = ReturnType<typeof useRuntimeConfig>;

/** Deep copy of JSON-like data: the runtime config is inlined as JSON and env values are parsed with `destr`. */
function clone<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map(clone) as T;
  }
  if (value && typeof value === 'object') {
    const copy: Record<string, unknown> = {};
    for (const key in value) {
      copy[key] = clone((value as Record<string, unknown>)[key]);
    }
    return copy as T;
  }
  return value;
}

/**
 * Builds the request runtime config once per environment instead of once per request.
 *
 * The first `useRuntimeConfig(event)` of a request deep-clones the whole
 * runtime config and looks each of its keys up in `process.env`, twice
 * (`NITRO_` and `NUXT_` prefixes). With the route rules, robots groups and
 * module options a docs site carries, that is ~1,200 keys, and
 * `nuxt-agent-discovery` makes the call on every request, static files
 * included: it took ~60% of the server's CPU time.
 *
 * The result only depends on the env variables Nitro reads, so it is kept
 * along with their values and recomputed (by Nitro) when they change. Each
 * request still gets its own copy, so changes stay scoped to the request.
 */
export default defineNitroPlugin((nitroApp) => {
  const { envPrefix, envExpansion } = useRuntimeConfig().nitro ?? {};
  // The prefixes Nitro reads; with env expansion, any variable can be referenced.
  const prefixes = ['NITRO_', envPrefix ?? process.env.NITRO_ENV_PREFIX ?? '_'];
  const readsAnyVariable = !!(envExpansion ?? process.env.NITRO_ENV_EXPANSION);

  let cache: { env: string; config: RuntimeConfig } | undefined;

  function envSignature() {
    let signature = '';
    for (const name in process.env) {
      if (readsAnyVariable || prefixes.some(prefix => name.startsWith(prefix))) {
        signature += `${name}=${process.env[name]}\0`;
      }
    }
    return signature;
  }

  nitroApp.hooks.hook('request', (event) => {
    const context = event.context.nitro;
    if (!context || context.runtimeConfig) {
      return;
    }
    const env = envSignature();
    if (cache?.env === env) {
      context.runtimeConfig = clone(cache.config);
      return;
    }
    // Nitro builds this request's config; keep a copy before the request can change it.
    cache = { env, config: clone(useRuntimeConfig(event)) };
  });
});
