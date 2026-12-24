<template>
  <DocsNavigation :items="sidebarNavigation" />
</template>

<script setup lang="ts">
const { sidebarNavigation } = useSubNavigation();
</script>
