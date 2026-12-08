<script setup lang="ts">
import { computed } from "vue";

type ButtonProps = {
  isActive?: boolean;
  isDisabled?: boolean;
};

const props = withDefaults(defineProps<ButtonProps>(), {
  isDisabled: false,
});
const emit = defineEmits(["click"]);
const computedClass = computed(() => ({
  active: props.isActive,
}));
</script>

<template>
  <button :class="computedClass" :disabled="props.isDisabled" @click="emit('click')">
    <slot />
  </button>
</template>

<style scoped>
button {
  background-color: var(--btn-bg-color);
  color: var(--btn-text-color);
  border-color: #8575bc;
  width: auto;
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition:
    border-color 0.25s,
    transform 0.25s;

  &:active {
    transform: scale(0.97);
  }

  &:hover {
    border-color: #8575bc;
  }

  &:focus-visible {
    outline: 4px auto #2f2f2f;
  }
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
  &.active {
    background-color: #fff;
  }
}
</style>
