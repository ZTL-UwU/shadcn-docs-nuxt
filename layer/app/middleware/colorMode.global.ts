export default defineNuxtRouteMiddleware((to) => {
  const { forced } = useShadcnDocsColorMode();
  if (forced) {
    to.meta.colorMode = forced;
  }
});
