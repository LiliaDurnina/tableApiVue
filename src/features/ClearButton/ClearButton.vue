<script setup lang="ts">
import { BaseButton } from "../../shared/ui/Button";

type ButtonClearProps = {
  handleClear: () => void;
};
const props = defineProps<ButtonClearProps>();
</script>
<template>
  <BaseButton @click="props.handleClear">Очистить</BaseButton>
</template>
