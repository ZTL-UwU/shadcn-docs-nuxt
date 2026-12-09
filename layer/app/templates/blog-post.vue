<template>
  <!-- Placeholder blog post template: P2D replaces this with BlogHeader, BlogAuthors, tags, and layout -->
  <article
    v-if="post"
    class="docs-content mx-auto w-full max-w-3xl space-y-6 px-4 py-12 sm:px-6"
  >
    <header class="space-y-2 border-b border-border pb-6">
      <h1 class="text-3xl font-semibold tracking-tight text-foreground">
        {{ post.title }}
      </h1>
      <p
        v-if="post.description"
        class="text-base text-muted-foreground"
      >
        {{ post.description }}
      </p>
    </header>

    <ContentRenderer
      :value="post"
      class="space-y-4 text-sm leading-7 text-foreground/90"
    />
  </article>
</template>

<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import type { BlogPost } from '../types';
import { kebabCase } from 'scule';
import { withoutTrailingSlash } from 'ufo';
import { getLocaleKey } from '../../utils/locale';

const route = useRoute();
const { locale, isEnabled } = useShadcnDocsI18n();

const normalizedPath = computed(() => withoutTrailingSlash(route.path) || '/blog');
const collectionName = computed(() =>
  isEnabled.value ? `blog_${getLocaleKey(locale.value)}` : 'blog',
);

const { data: post } = await useAsyncData(
  () => `blog-post:${collectionName.value}:${kebabCase(normalizedPath.value)}`,
  () => queryCollection(collectionName.value as keyof Collections)
    .path(normalizedPath.value)
    .first() as Promise<BlogPost | null>,
  { watch: [normalizedPath, collectionName] },
);

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post not found',
    fatal: true,
  });
}

useSeo({
  title: computed(() => post.value?.seo?.title || post.value?.title),
  description: computed(() => post.value?.seo?.description || post.value?.description),
  type: 'article',
  ogImage: computed(() => post.value?.seo?.ogImage || post.value?.image),
});
</script>
