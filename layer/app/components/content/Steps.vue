<template>
  <div
    data-slot="prose-steps"
    :data-level="level"
    class="prose-steps my-6 ml-4 border-l border-border pl-8"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
/** Numbers every heading of `level` inside the block as a step. */
withDefaults(defineProps<{
  level?: 2 | 3 | 4 | 5 | 6 | '2' | '3' | '4' | '5' | '6';
}>(), {
  level: 3,
});
</script>

<style>
.prose-steps {
  counter-reset: step;
}

/* The ring around a number hides the rail, so it has to match the surface behind it. */
[data-slot="prose-card"] .prose-steps {
  --steps-surface: var(--card);
}

.prose-steps > :first-child {
  margin-top: 0;
}

.prose-steps > :last-child {
  margin-bottom: 0;
}

.prose-steps[data-level="2"] > h2,
.prose-steps[data-level="3"] > h3,
.prose-steps[data-level="4"] > h4,
.prose-steps[data-level="5"] > h5,
.prose-steps[data-level="6"] > h6 {
  position: relative;
  counter-increment: step;
  margin-top: 2rem;
  font-size: 1rem;
}

.prose-steps[data-level="2"] > h2:first-child,
.prose-steps[data-level="3"] > h3:first-child,
.prose-steps[data-level="4"] > h4:first-child,
.prose-steps[data-level="5"] > h5:first-child,
.prose-steps[data-level="6"] > h6:first-child {
  margin-top: 0;
}

.prose-steps[data-level="2"] > h2::before,
.prose-steps[data-level="3"] > h3::before,
.prose-steps[data-level="4"] > h4::before,
.prose-steps[data-level="5"] > h5::before,
.prose-steps[data-level="6"] > h6::before {
  content: counter(step);
  position: absolute;
  top: 0.5lh;
  left: calc(-2rem - 0.875rem - 0.5px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  translate: 0 -50%;
  border-radius: 9999px;
  border: 4px solid var(--steps-surface, var(--background));
  background: var(--muted);
  color: var(--foreground);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 500;
}
</style>
