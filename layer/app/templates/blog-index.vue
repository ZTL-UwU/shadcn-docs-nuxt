<template>
  <div
    class="flex flex-col gap-10"
    data-slot="blog-index"
  >
    <header class="flex max-w-2xl flex-col gap-3">
      <h1 class="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {{ title }}
      </h1>
      <p
        v-if="description"
        class="text-lg text-pretty text-muted-foreground"
      >
        {{ description }}
      </p>
    </header>

    <ContentRenderer
      v-if="intro?.body?.value?.length"
      :value="intro"
      :data="appConfig.docs?.data"
      class="docs-content space-y-4 text-sm leading-7 text-foreground/90"
    />

    <div
      v-if="posts?.length"
      class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      <BlogPostCard
        v-for="post in posts"
        :key="post.path"
        :post="post"
        :show-fallback-cover="hasAnyCover"
      />
    </div>
    <p
      v-else
      class="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground"
    >
      {{ t('blog.empty') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import type { BlogPost } from '../types';
import { withoutTrailingSlash } from 'ufo';
import { getLocaleKey } from '../../utils/locale';

definePageMeta({
  layout: 'blog',
});

const appConfig = useAppConfig();
const { locale, isEnabled, localePath, t } = useShadcnDocsI18n();

const collectionName = computed(() =>
  (isEnabled.value ? `blog_${getLocaleKey(locale.value)}` : 'blog') as keyof Collections,
);
const basePath = computed(() => withoutTrailingSlash(localePath('/blog')) || '/blog');

const { data } = await useAsyncData(
  () => `blog-index:${collectionName.value}`,
  async () => {
    const [intro, posts] = await Promise.all([
      // An optional `blog/index.md` provides the title, description and an intro.
      queryCollection(collectionName.value).path(basePath.value).first(),
      queryCollection(collectionName.value)
        .where('path', '<>', basePath.value)
        // `blog` collections are optional, so their fields are not always in the generated types.
        .select(...(['path', 'title', 'description', 'date', 'image', 'authors', 'tags', 'excerpt'] as never[]))
        .order('date' as never, 'DESC')
        .all(),
    ]);
    return {
      intro: intro as BlogPost | null,
      posts: posts as unknown as BlogPost[],
    };
  },
  { watch: [collectionName] },
);

const intro = computed(() => data.value?.intro ?? null);
const posts = computed(() => data.value?.posts ?? []);
const hasAnyCover = computed(() => posts.value.some(post => Boolean(post.image)));

const title = computed(() => intro.value?.title || appConfig.blog?.title || t('blog.title'));
const description = computed(() => intro.value?.description || appConfig.blog?.description || t('blog.description'));

useSeo({
  title: computed(() => intro.value?.seo?.title || title.value),
  description: computed(() => intro.value?.seo?.description || description.value),
  type: 'website',
  collection: 'blog-index',
});
</script>
