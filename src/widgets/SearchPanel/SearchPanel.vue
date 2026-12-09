<script setup lang="ts">
import { ref } from "vue";
import { ClearButton } from "../../features/ClearButton";
import { mydebounce } from "../../shared/libs";
import { NameChanged } from "../../shared/model/filterName/NameChanged";
import { BaseInput } from "../../shared/ui/Input";

const debounceName = mydebounce((newValue) => NameChanged(newValue), 800);

const nameInput = ref<string>("");
const handleInput = (newValue: string): void => {
  nameInput.value = newValue;
  debounceName(newValue);
};

const handleClearName = () => {
  nameInput.value = "";

  debounceName.clearTimer();
  NameChanged("");
};
</script>

<template>
  <div class="search-panel">
    <BaseInput :model-value="nameInput" @update:model-value="handleInput" />
    <ClearButton :handle-clear="handleClearName" />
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
