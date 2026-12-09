<template>
  <article
    class="group/post relative flex flex-col overflow-hidden rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10 transition-shadow hover:ring-foreground/20"
    data-slot="blog-post-card"
  >
    <div
      v-if="post.image"
      class="aspect-video overflow-hidden border-b border-border bg-muted"
    >
      <img
        :src="post.image"
        :alt="post.title"
        loading="lazy"
        class="size-full object-cover transition-transform duration-300 group-hover/post:scale-[1.02]"
      >
    </div>

    <div class="flex flex-1 flex-col gap-3 p-5">
      <BlogDate
        :date="post.date"
        class="text-xs text-muted-foreground"
      />

      <h2 class="text-lg leading-snug font-semibold tracking-tight text-foreground">
        <NuxtLink
          :to="post.path"
          class="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
        >
          {{ post.title }}
        </NuxtLink>
      </h2>

      <ContentRenderer
        v-if="hasExcerpt"
        :value="post"
        excerpt
        class="line-clamp-3 text-sm leading-relaxed text-muted-foreground [&_p]:inline"
      />
      <p
        v-else-if="post.description"
        class="line-clamp-3 text-sm leading-relaxed text-muted-foreground"
      >
        {{ post.description }}
      </p>

      <BlogTags
        :tags="post.tags"
        class="mt-auto pt-1"
      />

      <BlogAuthors
        v-if="post.authors?.length"
        :authors="post.authors"
        :linked="false"
        class="border-t border-border pt-3"
      />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { BlogPost } from '../../types';

const props = defineProps<{
  post: BlogPost;
}>();

// Posts with a `<!-- more -->` divider show the text above it instead of the description.
const hasExcerpt = computed(() => {
  const excerpt = props.post.excerpt as { value?: unknown[]; children?: unknown[] } | undefined;
  return !!(excerpt?.value?.length || excerpt?.children?.length);
});
</script>
