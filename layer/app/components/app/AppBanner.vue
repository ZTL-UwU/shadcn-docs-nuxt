<template>
  <div
    v-if="visible"
    class="sticky top-0 z-50 h-(--banner-height) w-full bg-muted/60 text-sm text-foreground backdrop-blur supports-backdrop-filter:bg-muted/40"
    :class="{ 'border-b border-border': banner?.border !== false }"
    role="region"
    :aria-label="t('banner.label')"
    data-slot="app-banner"
  >
    <div class="mx-auto flex h-full w-full max-w-(--container-max-width) items-center gap-2 px-4 sm:px-6 lg:px-8">
      <div
        class="flex-1"
        aria-hidden="true"
      />

      <NuxtLink
        v-if="link"
        :to="link"
        :target="banner?.target || undefined"
        class="group inline-flex min-w-0 items-center gap-1.5 font-medium underline-offset-4 hover:underline"
      >
        <MDC
          :value="content"
          tag="span"
          unwrap="p"
          class="truncate"
        />
        <Icon
          name="lucide:arrow-right"
          class="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
        />
      </NuxtLink>
      <MDC
        v-else
        :value="content"
        tag="span"
        unwrap="p"
        class="min-w-0 truncate font-medium [&_a]:underline [&_a]:underline-offset-4"
      />

      <div class="flex flex-1 justify-end">
        <UiButton
          v-if="banner?.showClose !== false"
          variant="ghost"
          size="icon-xs"
          :aria-label="t('banner.close')"
          @click="dismiss"
        >
          <Icon name="lucide:x" />
        </UiButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const BANNER_HEIGHT = '2.5rem';

const appConfig = useAppConfig();
const { t, locale, localePath } = useShadcnDocsI18n();

const banner = computed(() => appConfig.banner);

const content = computed(() => {
  const value = banner.value?.content;
  if (!value) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  return value[locale.value] ?? Object.values(value)[0] ?? '';
});

const link = computed(() => {
  const to = banner.value?.to;
  if (!to) {
    return undefined;
  }
  return to.startsWith('/') ? localePath(to) : to;
});

/** FNV-1a, so a new announcement gets a new key and shows again after a dismissal. */
function hashContent(value: string): string {
  let hash = 0x811C9DC5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

const contentKey = computed(() => hashContent(`${content.value}|${banner.value?.to ?? ''}`));

const dismissed = useCookie<string | null | undefined>('shadcn-docs:banner', {
  path: '/',
  sameSite: 'lax',
  maxAge: 60 * 60 * 24 * 365,
});

const visible = computed(() =>
  !!banner.value?.enable
  && !!content.value
  && dismissed.value !== contentKey.value,
);

function dismiss() {
  dismissed.value = contentKey.value;
}

// Sticky chrome below the banner offsets itself by `--banner-height`. `html:root` outranks
// the `:root` default in the layer stylesheet, whichever order the two end up in.
useHead({
  style: computed(() => visible.value
    ? [{ key: 'shadcn-docs-banner', textContent: `html:root{--banner-height:${BANNER_HEIGHT}}` }]
    : []),
});
</script>
