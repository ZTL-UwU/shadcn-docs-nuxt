<template>
  <div
    v-if="post"
    class="mx-auto grid w-full max-w-5xl grid-cols-1 gap-10"
    :class="{ 'xl:max-w-6xl xl:grid-cols-[minmax(0,1fr)_14rem]': showToc }"
    data-slot="blog-post"
  >
    <article class="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-8">
      <UiButton
        variant="ghost"
        size="sm"
        class="-ml-2.5 self-start text-muted-foreground"
        as-child
      >
        <NuxtLink :to="basePath">
          <Icon name="lucide:arrow-left" />
          {{ t('blog.back') }}
        </NuxtLink>
      </UiButton>

      <BlogPostHeader :post="post" />

      <img
        v-if="post.image"
        :src="post.image"
        :alt="post.title"
        class="aspect-video w-full rounded-xl border border-border bg-muted object-cover"
      >

      <ContentRenderer
        :value="post"
        :data="appConfig.docs?.data"
        class="docs-content space-y-4 text-sm leading-7 text-foreground/90"
      />

      <BlogSurround
        v-if="showPrevNext"
        :surround="surround"
        class="border-t border-border pt-8"
      />
    </article>

    <aside
      v-if="showToc"
      class="hidden xl:block"
    >
      <div class="sticky top-[calc(var(--docs-offset)+2rem)] max-h-[calc(100svh-var(--docs-offset)-4rem)] overflow-y-auto">
        <DocsToc
          :links="post.body?.toc?.links ?? []"
          :title="t('blog.toc')"
        />
      </div>
    </aside>
  </div>
</template>

<script setup lang="ts">
import type { Collections, PageCollections } from '@nuxt/content';
import type { BlogPost } from '../types';
import { kebabCase } from 'scule';
import { withoutTrailingSlash } from 'ufo';
import { getLocaleKey } from '../../utils/locale';

definePageMeta({
  layout: 'blog',
});

const route = useRoute();
const appConfig = useAppConfig();
const { locale, isEnabled, localePath, t } = useShadcnDocsI18n();

const normalizedPath = computed(() => withoutTrailingSlash(route.path) || '/blog');
const basePath = computed(() => withoutTrailingSlash(localePath('/blog')) || '/blog');
const collectionName = computed(() =>
  (isEnabled.value ? `blog_${getLocaleKey(locale.value)}` : 'blog') as keyof Collections & keyof PageCollections,
);

const [{ data: post }, { data: surround }] = await Promise.all([
  useAsyncData(
    () => `blog-post:${collectionName.value}:${kebabCase(normalizedPath.value)}`,
    () => queryCollection(collectionName.value)
      .path(normalizedPath.value)
      .first() as Promise<BlogPost | null>,
    { watch: [normalizedPath, collectionName] },
  ),
  useAsyncData(
    () => `blog-surround:${collectionName.value}:${kebabCase(normalizedPath.value)}`,
    () => queryCollectionItemSurroundings(collectionName.value, normalizedPath.value, {
      fields: ['date' as never],
    })
      .where('path', '<>', basePath.value)
      .order('date' as never, 'DESC'),
    { watch: [normalizedPath, collectionName] },
  ),
]);

// `/blog` itself belongs to the index template, so an `index.md` is never rendered as a post.
if (!post.value || post.value.path === basePath.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post not found',
    fatal: true,
  });
}

const showToc = computed(() =>
  appConfig.blog?.toc !== false
  && post.value?.toc !== false
  && !!post.value?.body?.toc?.links?.length,
);
const showPrevNext = computed(() => appConfig.blog?.prevNext !== false && post.value?.prevNext !== false);

useSeo({
  title: computed(() => post.value?.seo?.title || post.value?.title),
  description: computed(() => post.value?.seo?.description || post.value?.description),
  type: 'article',
  collection: 'blog',
  ogImage: computed(() => post.value?.seo?.ogImage || post.value?.image),
  publishedAt: computed(() => {
    const date = post.value?.date;
    return date ? String(date instanceof Date ? date.toISOString() : date).slice(0, 10) : undefined;
  }),
});
</script>
