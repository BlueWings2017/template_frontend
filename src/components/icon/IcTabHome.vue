<template>
  <svg
    width="26"
    height="26"
    viewBox="0 0 26 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M13 4L23 13H20V21H15V15H11V21H6V13H3L13 4Z"
      :style="{ fill: isActive ? activeColor : defaultColor }"
    />
  </svg>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  isActive: {
    type: Boolean,
    default: false,
  },
  defaultColor: {
    type: String,
    default: '#F3E8E8',
  },
  activeColor: {
    type: String,
    default: 'var(--color-tab-content)',
  },
});
</script>
