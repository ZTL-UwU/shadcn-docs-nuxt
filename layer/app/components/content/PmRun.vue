<template>
  <PmCommands
    :commands="run(script)"
    :no-sync="noSync"
  />
</template>

<script setup lang="ts">
/** `:pm-run{script}`: run a package script with every configured package manager. */
defineProps<{
  script: string;
  noSync?: boolean;
}>();

const { run } = usePm();
</script>
