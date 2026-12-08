<script setup lang="ts">
import { ref } from "vue";
import { ClearButton } from "../../features/ClearButton";
import { BaseInput } from "../../shared/ui/Input";

const nameInput = ref("");
const clearName = () => {
  nameInput.value = "";
};
</script>

<template>
  <div class="search-panel">
    <BaseInput v-model="nameInput" />
    <ClearButton :handle-clear="clearName" />
  </div>
</template>
<style scoped>
.search-panel {
  display: flex;
  flex-direction: row;
  gap: 1rem;
  justify-content: flex-start;
}
</style>
