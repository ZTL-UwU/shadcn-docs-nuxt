<template>
  <div
    class="grid gap-4"
    data-slot="theme-customizer"
  >
    <div class="flex items-start justify-between gap-2">
      <div class="grid gap-0.5">
        <p class="text-sm font-medium text-foreground">
          {{ t('theme.customize') }}
        </p>
        <p class="text-xs text-muted-foreground">
          {{ t('theme.description') }}
        </p>
      </div>
      <UiButton
        variant="ghost"
        size="icon-sm"
        :disabled="isDefault"
        :aria-label="t('theme.reset')"
        :title="t('theme.reset')"
        @click="reset"
      >
        <Icon name="lucide:rotate-ccw" />
      </UiButton>
    </div>

    <section
      class="grid gap-1.5"
      :aria-labelledby="`${id}-color`"
    >
      <p
        :id="`${id}-color`"
        class="text-xs font-medium text-muted-foreground"
      >
        {{ t('theme.color') }}
      </p>
      <div class="grid grid-cols-3 gap-1.5">
        <UiButton
          v-for="item in themes"
          :key="item.name"
          variant="outline"
          size="sm"
          class="justify-start"
          :class="activeClass(theme === item.name)"
          :aria-pressed="theme === item.name"
          @click="setTheme(item.name)"
        >
          <span
            class="flex size-4 shrink-0 items-center justify-center rounded-full bg-(--swatch-light) dark:bg-(--swatch-dark)"
            :style="{ '--swatch-light': item.swatch.light, '--swatch-dark': item.swatch.dark }"
          >
            <Icon
              v-if="theme === item.name"
              name="lucide:check"
              class="size-3! text-white"
            />
          </span>
          <span class="truncate capitalize">{{ item.name }}</span>
        </UiButton>
      </div>
    </section>

    <section
      class="grid gap-1.5"
      :aria-labelledby="`${id}-radius`"
    >
      <p
        :id="`${id}-radius`"
        class="text-xs font-medium text-muted-foreground"
      >
        {{ t('theme.radius') }}
      </p>
      <div class="grid grid-cols-6 gap-1.5">
        <UiButton
          v-for="value in radii"
          :key="value"
          variant="outline"
          size="sm"
          class="px-0 tabular-nums"
          :class="activeClass(radius === value)"
          :aria-pressed="radius === value"
          :aria-label="`${t('theme.radius')} ${value}rem`"
          @click="setRadius(value)"
        >
          {{ value }}
        </UiButton>
      </div>
    </section>

    <section
      v-if="!forcedColorMode"
      class="grid gap-1.5"
      :aria-labelledby="`${id}-mode`"
    >
      <p
        :id="`${id}-mode`"
        class="text-xs font-medium text-muted-foreground"
      >
        {{ t('theme.mode') }}
      </p>
      <div class="grid grid-cols-3 gap-1.5">
        <UiButton
          v-for="mode in modes"
          :key="mode.value"
          variant="outline"
          size="sm"
          :class="activeClass(colorModePreference === mode.value)"
          :aria-pressed="colorModePreference === mode.value"
          @click="setMode(mode.value)"
        >
          <Icon :name="mode.icon" />
          {{ t(`theme.${mode.value}`) }}
        </UiButton>
      </div>
    </section>

    <UiButton
      variant="secondary"
      size="sm"
      class="w-full"
      @click="copyCss"
    >
      <Icon :name="copied ? 'lucide:check' : 'lucide:clipboard'" />
      {{ t('theme.copyCss') }}
    </UiButton>
  </div>
</template>

<script setup lang="ts">
import type { ColorModePreference } from '../composables/useThemes';
import { showToast } from '../utils/toast';

const { t } = useShadcnDocsI18n();
const {
  themes,
  radii,
  theme,
  radius,
  colorModePreference,
  forcedColorMode,
  isDefault,
  setTheme,
  setRadius,
  reset,
} = useThemes();

const id = useId();
const copied = ref(false);

const modes: Array<{ value: ColorModePreference; icon: string }> = [
  { value: 'light', icon: 'lucide:sun' },
  { value: 'dark', icon: 'lucide:moon' },
  { value: 'system', icon: 'lucide:monitor' },
];

function setMode(value: ColorModePreference) {
  colorModePreference.value = value;
}

function activeClass(active: boolean) {
  return active ? 'border-primary! ring-1 ring-primary' : '';
}

let copiedTimer: ReturnType<typeof setTimeout> | undefined;

async function copyCss() {
  try {
    // Palette data is only needed here, so it is fetched on demand.
    const { buildThemeCss } = await import('../lib/theme-palettes');
    await navigator.clipboard.writeText(buildThemeCss(theme.value, radius.value));
    copied.value = true;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => (copied.value = false), 2000);
    await showToast('success', t('theme.copied'));
  } catch {
    await showToast('error', t('theme.copyFailed'));
  }
}

onBeforeUnmount(() => clearTimeout(copiedTimer));
</script>
