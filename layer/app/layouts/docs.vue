<template>
  <main class="min-h-[calc(100svh-var(--docs-offset))] flex-1">
    <div class="mx-auto w-full max-w-(--container-max-width) px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside
          v-if="$route.meta.aside !== false"
          class="hidden lg:block"
        >
          <div class="sticky top-(--docs-offset) max-h-[calc(100svh-var(--docs-offset))] overflow-y-auto py-8 pr-4">
            <slot name="aside-left">
              <DocsAsideLeft />
            </slot>
          </div>
        </aside>

        <div class="min-w-0 py-8">
          <slot />
        </div>
      </div>
    </div>
  </main>
</template>
