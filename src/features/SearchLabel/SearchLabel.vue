<script setup lang="ts">
import { useUnit } from "effector-vue/composition";
import { $filterName } from "../../shared/model/filterName/nameStoreEffector";

const filterName = useUnit($filterName);
</script>
<template>
  <span class="search-label">Поиск по {{ filterName }}</span>
</template>

<style scoped>
.search-label {
  width: 100%;
  text-align: center;
}
</style>
