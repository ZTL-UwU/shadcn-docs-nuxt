<template>
  <!-- Placeholder blog index template: P2D replaces this with BlogIndex + BlogCard list -->
  <div class="mx-auto w-full max-w-(--container-max-width) px-4 py-12 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-semibold tracking-tight text-foreground">
      Blog
    </h1>
    <ul
      v-if="posts?.length"
      class="mt-8 space-y-4"
    >
      <li
        v-for="post in posts"
        :key="post.path"
      >
        <NuxtLink
          :to="post.path"
          class="block rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
        >
          <p class="font-medium text-foreground">
            {{ post.title }}
          </p>
          <p
            v-if="post.description"
            class="mt-1 text-sm text-muted-foreground"
          >
            {{ post.description }}
          </p>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import type { BlogPost } from '../types';
import { getLocaleKey } from '../../utils/locale';

const { locale, isEnabled } = useShadcnDocsI18n();
const collectionName = computed(() =>
  isEnabled.value ? `blog_${getLocaleKey(locale.value)}` : 'blog',
);

const { data: posts } = await useAsyncData(
  () => `blog-index:${collectionName.value}`,
  () => queryCollection(collectionName.value as keyof Collections).all() as Promise<BlogPost[]>,
  { watch: [collectionName] },
);

useSeo({
  title: 'Blog',
  description: '',
  type: 'website',
});
</script>
