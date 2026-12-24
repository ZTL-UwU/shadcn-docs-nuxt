<template>
  <div
    v-if="enabled"
    class="docs-carbon-ads w-full"
    :class="{ 'max-lg:hidden': carbonAds?.disableInMobile }"
    :data-format="format"
    data-slot="docs-carbon-ads"
  >
    <div ref="container" />
    <p
      v-if="failed && carbonAds?.fallback"
      class="rounded-lg border border-border bg-card px-4 py-5 text-center text-xs leading-relaxed text-muted-foreground"
    >
      {{ fallbackMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
type CarbonWindow = Window & { _carbonads?: { refresh?: () => void } };

const SCRIPT_ID = '_carbonads_js';
const MOBILE_QUERY = '(max-width: 1023.98px)';

const appConfig = useAppConfig();
const route = useRoute();
const { t } = useShadcnDocsI18n();

const carbonAds = computed(() => appConfig.toc?.carbonAds);
const format = computed(() => carbonAds.value?.format || 'cover');

const enabled = computed(() =>
  !!carbonAds.value?.enable
  && !!carbonAds.value.code
  && !(import.meta.dev && carbonAds.value.disableInDev !== false),
);

const fallbackMessage = computed(() => carbonAds.value?.fallbackMessage || t('ads.fallback'));

const container = ref<HTMLElement | null>(null);
const failed = ref(false);

/** How long to wait for Carbon to render before showing the fallback. */
const RENDER_TIMEOUT = 5000;
let renderTimer: ReturnType<typeof setTimeout> | undefined;

function markFailed() {
  failed.value = true;
  document.getElementById(SCRIPT_ID)?.remove();
}

function scriptUrl() {
  const params = new URLSearchParams({ serve: carbonAds.value!.code!, format: format.value });
  if (carbonAds.value?.placement) {
    params.set('placement', carbonAds.value.placement);
  }
  return `https://cdn.carbonads.com/carbon.js?${params}`;
}

function load() {
  const el = container.value;
  if (!el || !enabled.value) {
    return;
  }
  if (carbonAds.value?.disableInMobile && window.matchMedia(MOBILE_QUERY).matches) {
    return;
  }
  // Carbon renders a single ad per page, next to the script tag with this id.
  if (document.getElementById(SCRIPT_ID)) {
    return;
  }

  failed.value = false;
  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = scriptUrl();
  // Ad blockers reject the request, which is the case the fallback message is for.
  script.addEventListener('error', markFailed);
  el.appendChild(script);

  // The script can load and still render nothing (unknown code, no ad to serve,
  // or its own request blocked), so also fall back when no ad shows up in time.
  clearTimeout(renderTimer);
  renderTimer = setTimeout(() => {
    if (!container.value?.querySelector('#carbonads')) {
      markFailed();
    }
  }, RENDER_TIMEOUT);
}

onMounted(load);

watch(() => route.path, (path, previous) => {
  if (path === previous || failed.value) {
    return;
  }
  const carbon = (window as CarbonWindow)._carbonads;
  if (container.value?.querySelector('#carbonads') && typeof carbon?.refresh === 'function') {
    carbon.refresh();
  }
});

onBeforeUnmount(() => {
  clearTimeout(renderTimer);
  container.value?.replaceChildren();
});
</script>

<style>
.docs-carbon-ads #carbonads {
  display: block;
  overflow: hidden;
  max-width: 100%;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background-color: var(--card);
  color: var(--card-foreground);
  font-family: inherit;
  font-size: 0.8125rem;
  line-height: 1.45;
  box-shadow: none;
}

.docs-carbon-ads #carbonads a {
  color: inherit;
  text-decoration: none;
}

.docs-carbon-ads #carbonads .carbon-wrap,
.docs-carbon-ads .carbon-responsive-wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.625rem;
  padding: 0.75rem;
  border: 0 !important;
  background-color: transparent !important;
}

.docs-carbon-ads #carbonads .carbon-img {
  display: block;
  flex: none !important;
  line-height: 0;
}

.docs-carbon-ads #carbonads .carbon-img img {
  width: 100%;
  max-width: 100% !important;
  height: auto;
  border-radius: calc(var(--radius) * 0.6);
}

.docs-carbon-ads #carbonads .carbon-text {
  display: block;
  padding: 0 !important;
  color: var(--muted-foreground) !important;
  font-size: 0.8125rem !important;
  text-align: left !important;
}

.docs-carbon-ads #carbonads .carbon-text:hover {
  color: var(--foreground) !important;
}

.docs-carbon-ads #carbonads .carbon-poweredby {
  display: block;
  padding: 0 0.75rem 0.625rem !important;
  background: transparent !important;
  color: var(--muted-foreground) !important;
  font-size: 0.625rem !important;
  letter-spacing: 0.04em;
  text-align: right;
  text-transform: uppercase;
}
</style>
