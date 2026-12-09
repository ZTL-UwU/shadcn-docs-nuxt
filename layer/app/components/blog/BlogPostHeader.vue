<template>
  <header
    class="flex flex-col gap-4 border-b border-border pb-8"
    data-slot="blog-post-header"
  >
    <div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
      <BlogDate :date="post.date" />
      <BlogTags :tags="post.tags" />
    </div>

    <h1 class="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
      {{ post.title }}
    </h1>

    <p
      v-if="post.description"
      class="text-lg text-pretty text-muted-foreground"
    >
      {{ post.description }}
    </p>

    <BlogAuthors
      :authors="post.authors"
      show-username
      size="default"
      class="pt-2"
    />
  </header>
</template>

<script setup lang="ts">
import type { BlogPost } from '../../types';

defineProps<{
  post: BlogPost;
}>();
</script>
