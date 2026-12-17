export default defineNitroPlugin((nitroApp) => {
  // Keeps the generated `/raw/index.md` description aligned with `llms.txt`
  // and `appConfig.seo.description` when `/` is not backed by markdown.
  nitroApp.hooks.hook('agent-discovery:index', (event, index) => {
    const llms = useRuntimeConfig(event).llms as { description?: string } | undefined;

    index.description ||= llms?.description || useAppConfig(event).seo?.description;
  });
});
