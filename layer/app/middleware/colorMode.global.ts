export default defineNuxtRouteMiddleware((to) => {
  const forced = getForcedColorMode();
  if (forced) {
    to.meta.colorMode = forced;
  }
});
