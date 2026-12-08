<script setup lang="ts">
type InputProps = {
  type?: string;
  placeholder?: string;
};
const name = defineModel<string>({ default: "" });

const props = withDefaults(defineProps<InputProps>(), { type: "text", placeholder: "" });
</script>

<template>
  <input v-model="name" :type="props.type" :placeholder="props.placeholder" />
</template>

<style scoped>
input {
  border-radius: 8px;
  border: 1px solid var(--btn-bg-color);
  font-size: 1em;
  padding: 15px;
}
</style>
