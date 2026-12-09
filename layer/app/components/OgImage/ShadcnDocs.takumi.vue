<template>
  <div
    class="relative flex size-full flex-col justify-between overflow-hidden p-[64px]"
    style="font-family: 'Inter', 'Noto Sans SC', sans-serif;"
    :style="canvasStyle"
  >
    <!-- Soft corner highlight to give the architectural grid depth -->
    <div
      class="pointer-events-none absolute inset-0"
      :style="vignetteStyle"
    />

    <!-- Top bar: brand lockup + optional section pill -->
    <div class="relative flex w-full items-center justify-between gap-6">
      <div class="flex items-center gap-4">
        <img
          v-if="logoSrc"
          :src="logoSrc"
          :alt="brandTitle || 'Logo'"
          class="h-[44px] w-auto"
        >
        <div
          v-else
          class="flex size-[42px] items-center justify-center rounded-[10px]"
          :style="markStyle"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M20.5 11.5L11.5 20.5M18 3.5L3.5 18"
              :stroke="isDark ? '#09090b' : '#ffffff'"
              stroke-width="2.5"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <span
          v-if="showBrandTitle"
          class="text-[26px] font-semibold tracking-[-0.02em]"
          :style="{ color: palette.fg }"
        >
          {{ brandTitle }}
        </span>
      </div>

      <div
        v-if="headline"
        class="flex items-center rounded-full px-[18px] py-[7px] text-[19px] font-medium"
        :style="badgeStyle"
      >
        {{ headline }}
      </div>
    </div>

    <!-- Main title & description -->
    <div class="relative my-auto flex flex-col gap-[22px] py-6">
      <h1
        v-if="displayTitle"
        class="m-0 max-w-[1040px] text-[62px] font-bold leading-[1.12] tracking-[-0.03em]"
        :style="{ color: palette.fg }"
      >
        {{ displayTitle }}
      </h1>
      <p
        v-if="displayDescription"
        class="m-0 max-w-[960px] text-[28px] font-normal leading-[1.45]"
        :style="{ color: palette.muted }"
      >
        {{ displayDescription }}
      </p>
    </div>

    <!-- Footer bar -->
    <div
      class="relative flex w-full items-center justify-between pt-[22px]"
      :style="{ borderTop: `1px solid ${palette.border}` }"
    >
      <span
        v-if="siteHost"
        class="text-[20px] font-medium"
        :style="{ color: palette.subtle }"
      >
        {{ siteHost }}
      </span>
      <span
        v-else
        class="text-[20px] font-medium"
        :style="{ color: palette.subtle }"
      >
        {{ brandTitle }}
      </span>

      <div class="flex items-center gap-[8px]">
        <div
          class="size-[10px] rounded-full"
          :style="{ backgroundColor: palette.fg }"
        />
        <div
          class="size-[10px] rounded-full"
          :style="{ backgroundColor: palette.borderStrong }"
        />
        <div
          class="size-[10px] rounded-full"
          :style="{ backgroundColor: palette.border }"
        />
      </div>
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
  ? {
      bg: '#09090b',
      fg: '#fafafa',
      muted: '#a1a1aa',
      subtle: '#71717a',
      grid: 'rgba(255, 255, 255, 0.065)',
      border: '#27272a',
      borderStrong: '#3f3f46',
      surface: '#18181b',
    }
  : {
      bg: '#ffffff',
      fg: '#09090b',
      muted: '#52525b',
      subtle: '#71717a',
      grid: 'rgba(9, 9, 11, 0.06)',
      border: '#e4e4e7',
      borderStrong: '#d4d4d8',
      surface: '#f4f4f5',
    });

const canvasStyle = computed(() => ({
  backgroundColor: palette.value.bg,
  backgroundSize: '80px 80px',
  backgroundImage: `linear-gradient(to right, ${palette.value.grid} 1px, transparent 1px), linear-gradient(to bottom, ${palette.value.grid} 1px, transparent 1px)`,
}));

const vignetteStyle = computed(() => ({
  backgroundImage: isDark.value
    ? 'radial-gradient(circle at 88% 12%, rgba(255, 255, 255, 0.08) 0%, transparent 52%)'
    : 'radial-gradient(circle at 88% 12%, rgba(9, 9, 11, 0.035) 0%, transparent 52%)',
}));

const markStyle = computed(() => ({
  backgroundColor: palette.value.fg,
}));

const badgeStyle = computed(() => ({
  backgroundColor: palette.value.surface,
  border: `1px solid ${palette.value.border}`,
  color: palette.value.muted,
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

const siteHost = computed(() => {
  if (!siteUrl) {
    return '';
  }
  return siteUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '');
});

const displayTitle = computed(() => props.title?.slice(0, 60));
const displayDescription = computed(() => props.description?.slice(0, 200));
</script>
