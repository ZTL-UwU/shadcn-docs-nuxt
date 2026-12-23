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
        :src="assetUrl(post.image)"
        :alt="post.title"
        loading="lazy"
        class="size-full object-cover transition-transform duration-300 group-hover/post:scale-[1.02]"
      >
    </div>
    <div
      v-else-if="showFallbackCover"
      aria-hidden="true"
      data-slot="blog-post-fallback-cover"
      class="relative flex aspect-video flex-col justify-between overflow-hidden border-b border-border bg-muted/40 p-5"
      style="background-image: radial-gradient(color-mix(in oklab, var(--foreground) 12%, transparent) 1px, transparent 1px); background-size: 16px 16px;"
    >
      <div class="flex items-center justify-between gap-2">
        <span class="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/90 px-2 py-0.5 text-[11px] font-medium text-muted-foreground backdrop-blur-xs">
          <Icon
            name="lucide:newspaper"
            class="size-3"
          />
          {{ primaryTag || t('blog.title') }}
        </span>
      </div>
      <p class="line-clamp-2 text-lg leading-snug font-semibold tracking-tight text-foreground/85 transition-colors group-hover/post:text-foreground">
        {{ post.title }}
      </p>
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
        class="line-clamp-3 text-sm leading-relaxed text-muted-foreground [&_p]:inline [&_p]:leading-relaxed"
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

      <AppAuthors
        v-if="post.authors?.length"
        :authors="post.authors"
        :linked="false"
      />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { BlogPost } from '../../types';

const props = withDefaults(defineProps<{
  post: BlogPost;
  /** Render a subtle typographic cover when `post.image` is absent so mixed grids stay balanced. */
  showFallbackCover?: boolean;
}>(), {
  showFallbackCover: true,
});

const { t } = useShadcnDocsI18n();
const assetUrl = useAssetUrl();

const primaryTag = computed(() => props.post.tags?.[0]);

// Posts with a `<!-- more -->` divider show the text above it instead of the description.
const hasExcerpt = computed(() => {
  const excerpt = props.post.excerpt as { value?: unknown[]; children?: unknown[] } | undefined;
  return !!(excerpt?.value?.length || excerpt?.children?.length);
});
</script>
