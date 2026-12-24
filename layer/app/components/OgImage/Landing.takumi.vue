<template>
  <div
    class="relative flex size-full flex-col justify-between overflow-hidden bg-[#09090b] px-[80px] py-[60px]"
    style="font-family: 'Inter', 'Noto Sans SC', sans-serif;"
  >
    <!-- Soft top-right neutral glow -->
    <div
      class="absolute top-0 right-0 size-[700px]"
      style="background-image: radial-gradient(circle at top right, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.04) 40%, transparent 70%);"
    />
    <div
      class="absolute top-0 right-0 size-[340px]"
      style="background-image: radial-gradient(circle at top right, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.07) 35%, transparent 65%);"
    />

    <div class="relative flex w-full flex-1 flex-col items-center justify-center">
      <img
        v-if="logoSrc"
        :src="logoSrc"
        :alt="siteName || 'Logo'"
        class="mb-[32px] h-[52px] w-auto"
      >

      <h1
        v-if="title"
        class="m-0 mb-[22px] max-w-[960px] text-center text-[56px] font-bold leading-[1.12] tracking-[-0.03em] text-[#fafafa]"
      >
        {{ Array.from(title).slice(0, 60).join('') }}
      </h1>

      <p
        v-if="description"
        class="m-0 max-w-[880px] text-center text-[28px] leading-[1.42] text-[#a1a1aa]"
      >
        {{ Array.from(description).slice(0, 200).join('') }}
      </p>
    </div>

    <div class="relative flex items-center justify-center">
      <div
        v-if="siteName"
        class="rounded-[10px] border border-[#27272a] bg-[#18181b] px-[20px] py-[9px] text-[19px] font-medium text-[#e4e4e7]"
      >
        {{ siteName }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string;
  description?: string;
}>();

const appConfig = useAppConfig();
const { name } = useSiteConfig();

const siteName = computed(() => appConfig.header?.title || name || '');
const logoSrc = computed(() => appConfig.header?.logo?.dark || appConfig.header?.logo?.light || '');
</script>
