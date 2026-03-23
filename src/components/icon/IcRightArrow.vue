<template>
  <svg
    width="5"
    height="10"
    viewBox="0 0 5 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.5 8.75L4.25 5L0.500001 1.25"
      stroke="#E5939A"
      stroke-linecap="round"
      stroke-linejoin="round"
      :style="{ stroke: computedColor }"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue';
import { defineProps } from 'vue';

const props = defineProps({
  isActive: {
    type: Boolean,
    default: false,
  },
  defaultColor: {
    type: String,
    default: 'var(--color-primary-text)',
  },
  activeColor: {
    type: String,
    default: 'var(--color-primary)',
  },
});

const computedColor = computed(() => {
  return props.isActive ? props.activeColor : props.defaultColor;
});
</script>

<style scoped>
/* Add your styles here */
</style>
