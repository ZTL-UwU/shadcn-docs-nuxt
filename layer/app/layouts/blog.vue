<template>
  <main
    id="main-content"
    tabindex="-1"
    class="min-h-[calc(100svh-var(--docs-offset))] flex-1 scroll-mt-(--docs-offset) outline-none"
    data-slot="blog-layout"
  >
    <div class="mx-auto w-full max-w-(--container-max-width) px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <slot />
    </div>
  </main>
</template>
