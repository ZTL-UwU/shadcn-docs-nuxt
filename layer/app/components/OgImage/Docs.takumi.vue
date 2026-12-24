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

    <div class="relative flex flex-1 flex-col justify-center">
      <p
        v-if="headline"
        class="m-0 mb-[20px] text-[22px] font-semibold uppercase tracking-[0.06em] text-[#a1a1aa]"
      >
        {{ headline }}
      </p>
      <h1
        v-if="title"
        class="m-0 mb-[24px] w-full max-w-[920px] text-[54px] font-bold leading-[1.12] tracking-[-0.025em] text-[#fafafa]"
      >
        {{ Array.from(title).slice(0, 60).join('') }}
      </h1>
      <p
        v-if="description"
        class="m-0 w-full max-w-[900px] text-[28px] leading-[1.42] text-[#a1a1aa]"
      >
        {{ Array.from(description).slice(0, 200).join('') }}
      </p>
    </div>

    <div class="relative flex items-center justify-between">
      <div
        v-if="siteName"
        class="rounded-[10px] border border-[#27272a] bg-[#18181b] px-[20px] py-[9px] text-[19px] font-medium text-[#fafafa]"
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
  headline?: string;
}>();

const appConfig = useAppConfig();
const { name } = useSiteConfig();
const siteName = computed(() => appConfig.header?.title || name || '');
</script>
