<template>
  <CodeGroup :sync="noSync ? undefined : 'pm'">
    <ProsePre
      v-for="entry in commands"
      :key="entry.pm"
      :code="entry.command"
      language="bash"
      :filename="entry.pm"
    />
  </CodeGroup>
</template>

<script setup lang="ts">
import type { PmCommand } from '../../composables/usePm';

/** Shared renderer of `PmInstall`, `PmRun` and `PmX`. */
defineProps<{
  commands: PmCommand[];
  noSync?: boolean;
}>();
</script>
