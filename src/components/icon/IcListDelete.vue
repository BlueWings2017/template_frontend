<template>
  <svg
    width="9"
    height="10"
    viewBox="0 0 9 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M8 1.5L1 8.5M1 1.5L8 8.5" :style="{ stroke: computedColor }" />
  </svg>
</template>

<script setup>
import { defineProps, computed } from 'vue';
import { useStore } from 'vuex';

const props = defineProps({
  isActive: {
    type: Boolean,
    default: false,
  },
  defaultColor: {
    type: String,
    default: 'var(--color-black)',
  },
  activeColor: {
    type: String,
    default: 'var(--color-tab-content)',
  },
});

const store = useStore();
const themeColor = computed(() => store.state.common.themeColor);
const computedColor = computed(() => {
  return props.isActive ? props.activeColor : props.defaultColor;
});
</script>
