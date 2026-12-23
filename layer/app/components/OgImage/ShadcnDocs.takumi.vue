<template>
  <div
    class="flex size-full flex-col justify-between p-[72px]"
    style="font-family: 'Inter', 'Noto Sans SC', sans-serif;"
    :style="canvasStyle"
  >
    <div class="flex w-full items-center justify-between gap-6">
      <div class="flex items-center gap-4">
        <img
          v-if="logoSrc"
          :src="logoSrc"
          :alt="brandTitle || 'Logo'"
          class="h-[44px] w-auto"
        >
        <span
          v-if="showBrandTitle"
          class="text-[28px] font-semibold tracking-[-0.02em]"
        >
          {{ brandTitle }}
        </span>
      </div>
      <span
        v-if="siteHost"
        class="text-[22px]"
        :style="{ color: palette.muted }"
      >
        {{ siteHost }}
      </span>
    </div>

    <div class="flex flex-col gap-5">
      <span
        v-if="headline"
        class="text-[26px] font-medium"
        :style="{ color: palette.muted }"
      >
        {{ headline }}
      </span>
      <h1
        v-if="displayTitle"
        class="m-0 max-w-[1040px] text-[68px] font-bold leading-[1.1] tracking-[-0.03em]"
      >
        {{ displayTitle }}
      </h1>
      <p
        v-if="displayDescription"
        class="m-0 max-w-[960px] text-[30px] leading-[1.45]"
        :style="{ color: palette.muted }"
      >
        {{ displayDescription }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title?: string;
  description?: string;
  headline?: string;
  colorMode?: 'light' | 'dark';
}>();

const appConfig = useAppConfig();
const { name: siteName, url: siteUrl } = useSiteConfig();

const isDark = computed(() => {
  if (props.colorMode) {
    return props.colorMode === 'dark';
  }
  const ogConfig = appConfig.seo?.ogImage;
  return typeof ogConfig === 'object' && ogConfig?.colorMode === 'dark';
});

const palette = computed(() => isDark.value
  ? { bg: '#09090b', fg: '#fafafa', muted: '#a1a1aa', grid: 'rgba(255, 255, 255, 0.065)' }
  : { bg: '#ffffff', fg: '#09090b', muted: '#71717a', grid: 'rgba(9, 9, 11, 0.06)' });

const canvasStyle = computed(() => ({
  color: palette.value.fg,
  backgroundColor: palette.value.bg,
  backgroundSize: '80px 80px',
  backgroundImage: `linear-gradient(to right, ${palette.value.grid} 1px, transparent 1px), linear-gradient(to bottom, ${palette.value.grid} 1px, transparent 1px)`,
}));

const brandTitle = computed(() => appConfig.header?.title || siteName || '');
const showBrandTitle = computed(() => appConfig.header?.showTitle !== false && !!brandTitle.value);

const logoSrc = computed(() => {
  const logo = appConfig.header?.logo;
  if (!logo) {
    return '';
  }
  return isDark.value
    ? (logo.dark || logo.light || '')
    : (logo.light || logo.dark || '');
});

const siteHost = computed(() => siteUrl?.replace(/^https?:\/\//, '').replace(/\/+$/, '') ?? '');

const displayTitle = computed(() => props.title ? Array.from(props.title).slice(0, 60).join('') : undefined);
const displayDescription = computed(() => props.description ? Array.from(props.description).slice(0, 200).join('') : undefined);
</script>
