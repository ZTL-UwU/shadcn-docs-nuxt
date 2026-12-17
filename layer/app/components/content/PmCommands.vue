<template>
  <CodeGroup :sync="noSync ? undefined : 'pm'">
    <ProsePre
      v-for="entry in commands"
      :key="entry.pm"
      :code="entry.command"
      language="bash"
      :filename="entry.pm"
      class="shiki"
    >
      <code><span class="line"><span
        v-for="(token, index) in tokenizeShellCommand(entry.command)"
        :key="index"
        :style="token.style"
      >{{ token.text }}</span></span></code>
    </ProsePre>
  </CodeGroup>
</template>

<script setup lang="ts">
import type { PmCommand } from '../../composables/usePm';
import { tokenizeShellCommand } from '../../utils/shellTokens';

/** Shared renderer of `PmInstall`, `PmRun` and `PmX`. */
defineProps<{
  commands: PmCommand[];
  noSync?: boolean;
}>();
</script>
