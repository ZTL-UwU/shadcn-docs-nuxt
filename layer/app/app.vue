<template>
  <AppShell
    :show-header="$route.meta.header !== false"
    :show-footer="$route.meta.footer !== false"
    show-loading-indicator
  >
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </AppShell>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
const site = useSiteConfig();

useSeoMeta({
  titleTemplate: appConfig.seo?.titleTemplate,
  title: appConfig.seo?.title,
  description: appConfig.seo?.description,
  ogSiteName: site.name,
  twitterCard: 'summary_large_image',
});
</script>
