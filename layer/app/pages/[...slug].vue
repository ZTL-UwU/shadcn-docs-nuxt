<template>
  <main class="mx-auto max-w-3xl px-6 py-12">
    <ContentRenderer :value="page!" class="space-y-4" />
  </main>
</template>

<script setup lang="ts">
const route = useRoute();

const { data: page } = await useAsyncData(
  () => `page:${route.path}`,
  () => queryCollection('docs').path(route.path).first(),
);

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true });
}
</script>
