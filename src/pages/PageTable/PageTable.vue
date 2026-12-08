<script setup lang="ts">
import { SeacrhLabel } from "../../features/SearchLabel";
import { SearchPanel } from "../../widgets/SearchPanel";
</script>

<template>
  <div class="wrapper">
    <SearchPanel />
    <SeacrhLabel />
  </div>
</template>

<style scoped>
.wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
