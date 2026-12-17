<template>
  <PmCommands
    :commands="execute(command)"
    :no-sync="noSync"
  />
</template>

<script setup lang="ts">
/** `:pm-x{command}`: run a package binary without installing it. */
defineProps<{
  command: string;
  noSync?: boolean;
}>();

const { execute } = usePm();
</script>
