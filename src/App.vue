<script setup lang="ts">
import { ref } from "vue";
import { BaseButton } from "./shared/ui/Button";
import BaseInput from "./shared/ui/Input/BaseInput.vue";

const name = ref("");
</script>

<template>
  <BaseButton> привет</BaseButton>
  <BaseInput v-model="name"></BaseInput>
</template>
