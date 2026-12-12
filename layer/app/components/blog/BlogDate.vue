<template>
  <time
    v-if="iso"
    :datetime="iso"
  >{{ formatted }}</time>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  date?: string | Date | null;
  format?: Intl.DateTimeFormatOptions['dateStyle'];
}>(), {
  format: 'long',
});

const { lang } = useShadcnDocsI18n();

// Content casts `date` fields to `YYYY-MM-DD`. Reading and formatting them in UTC keeps
// the day stable across server and visitor time zones (no hydration mismatch).
const iso = computed(() => {
  const value = props.date;
  if (!value) {
    return '';
  }
  const parsed = value instanceof Date
    ? value
    : new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value);
  return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString().slice(0, 10);
});

const formatted = computed(() => {
  if (!iso.value) {
    return '';
  }
  try {
    return new Intl.DateTimeFormat(lang.value, { dateStyle: props.format, timeZone: 'UTC' })
      .format(new Date(`${iso.value}T00:00:00Z`));
  } catch {
    return iso.value;
  }
});
</script>
