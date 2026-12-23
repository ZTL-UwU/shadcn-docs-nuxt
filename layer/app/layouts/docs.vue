<template>
  <main
    id="main-content"
    tabindex="-1"
    data-slot="docs-layout"
    class="min-h-[calc(100svh-var(--docs-offset))] flex-1 scroll-mt-(--docs-offset) outline-none"
  >
    <div class="mx-auto w-full max-w-(--container-max-width) px-4 sm:px-6 lg:px-8">
      <!-- A page opts out of the sidebar by rendering `data-docs-aside="false"` (frontmatter `aside: false` or `fullpage`). -->
      <div class="group/docs flex items-start gap-8 xl:gap-10">
        <DocsAsideLeft
          v-if="$route.meta.aside !== false"
          class="hidden lg:block group-has-[[data-docs-aside=false]]/docs:hidden!"
        />
        <div class="min-w-0 flex-1">
          <slot />
        </div>
      </div>
    </div>
  </main>
</template>
