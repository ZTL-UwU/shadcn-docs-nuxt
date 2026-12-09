<template>
  <PmCommands
    :commands="install(name, saveDev)"
    :no-sync="noSync"
  />
</template>

<script setup lang="ts">
/** `:pm-install{name}`: install commands for every configured package manager. */
defineProps<{
  /** Package(s) to add. Without it, the commands install all dependencies. */
  name?: string;
  saveDev?: boolean;
  noSync?: boolean;
}>();

const { install } = usePm();
</script>
