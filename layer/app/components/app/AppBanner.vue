<template>
  <AppBannerBar
    v-if="visible"
    :content="content"
    :to="banner?.to"
    :target="banner?.target"
    :border="banner?.border"
    :show-close="banner?.showClose"
    class="sticky top-0 z-50 max-lg:[html:has([data-slot=docs-aside-mobile-bar])_&]:backdrop-filter-none"
    role="region"
    :aria-label="t('banner.label')"
    data-slot="app-banner"
    @close="dismiss"
  />
</template>

<script setup lang="ts">
// Matches the `h-10` of `AppBannerBar`.
const BANNER_HEIGHT = '2.5rem';

const appConfig = useAppConfig();
const { t, locale } = useShadcnDocsI18n();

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

const COOKIE_NAME = 'shadcn-docs:banner';

/** FNV-1a, so a new announcement gets a new key and shows again after a dismissal. */
function hashContent(value: string): string {
  let hash = 0x811C9DC5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

// Every translation shares one key, so closing the banner in one language closes it in all of them.
const contentKey = computed(() => hashContent(JSON.stringify([banner.value?.content, banner.value?.to ?? ''])));

const cookie = useCookie<string | null | undefined>(COOKIE_NAME, {
  path: '/',
  sameSite: 'lax',
  maxAge: 60 * 60 * 24 * 365,
});

// Prerendered pages are built without the visitor's cookie. Hydrate with what the server
// knew (from the payload), and read the cookie once mounted. Until then `[data-banner]`,
// set by the inline script below, hides a dismissed banner.
const dismissed = useState('shadcn-docs:banner-dismissed', () => cookie.value ?? null);
onMounted(() => {
  dismissed.value = cookie.value ?? null;
});

const visible = computed(() =>
  !!banner.value?.enable
  && !!content.value
  && dismissed.value !== contentKey.value,
);

function dismiss() {
  cookie.value = contentKey.value;
  dismissed.value = contentKey.value;
}

if (import.meta.server) {
  useHead({
    script: [{
      key: 'shadcn-docs-banner',
      tagPosition: 'head',
      innerHTML: `(function(){try{var m=document.cookie.match(/(?:^|; )(?:${COOKIE_NAME}|${encodeURIComponent(COOKIE_NAME)})=([^;]*)/);if(m)document.documentElement.setAttribute('data-banner',decodeURIComponent(m[1]))}catch(e){}})()`,
    }],
  });
}

// Sticky chrome below the banner offsets itself by `--banner-height`. `html:root` outranks
// the `:root` default in the layer stylesheet, whichever order the two end up in.
useHead({
  style: computed(() => visible.value
    ? [{ key: 'shadcn-docs-banner', textContent: `html:root:not([data-banner="${contentKey.value}"]){--banner-height:${BANNER_HEIGHT}}[data-banner="${contentKey.value}"] [data-slot=app-banner]{display:none}` }]
    : []),
});
</script>
