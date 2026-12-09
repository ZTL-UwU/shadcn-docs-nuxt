<template>
  <!-- Placeholder chrome: P2A replaces AppFooter with credits, links, and social icons -->
  <footer
    class="w-full py-6 text-sm text-muted-foreground"
    :class="{ 'border-t border-border': appConfig.footer?.border !== false }"
    data-slot="app-footer"
  >
    <div class="mx-auto flex w-full max-w-(--container-max-width) items-center justify-between px-4 sm:px-6 lg:px-8">
      <p>{{ appConfig.footer?.credits || site.name }}</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
const site = useSiteConfig();
</script>
