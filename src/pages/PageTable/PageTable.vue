<script setup lang="ts">
import { SearchPanel } from "../../widgets/SearchPanel";
</script>

<template>
  <div class="wrapper">
    <SearchPanel />
  </div>
</template>

<style scoped>
.wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
