<template>
  <li
    data-slot="prose-li"
    class="mt-2 ps-[0.4em] leading-7 [&>:is(p,ul,ol,blockquote,figure)]:mt-2 [&>:first-child]:mt-0 [&>input[type=checkbox]]:me-2 [&>input[type=checkbox]]:align-[-0.1em] [&>input[type=checkbox]]:accent-primary"
  >
    <slot />
  </li>
</template>
