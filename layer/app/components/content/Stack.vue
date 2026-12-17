<template>
  <div
    data-slot="stack"
    class="my-6 divide-y divide-border overflow-hidden rounded-xl border border-border *:my-0! *:rounded-none! *:border-x-0! *:border-t-0! *:last:border-b-0! *:data-[slot=code-group]:border-0! *:[[data-slot=prose-card]]:ring-0"
  >
    <slot />
  </div>
</template>
