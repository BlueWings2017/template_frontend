<template>
  <svg
    width="26"
    height="33"
    viewBox="0 0 26 33"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.99817 33C8.06484 31.56 8.3315 26.4 8.3315 24H17.6648C17.6648 26.4 17.9315 31.56 18.9982 33H6.99817Z"
      fill="#FCEAE0"
      :style="{ fill: isActive ? backActiveColor : backDefaultColor }"
    />
    <path
      d="M22.998 12.6316C22.998 19.8113 18.5209 27 12.998 27C7.4752 27 2.99805 19.8113 2.99805 12.6316C2.99805 5.45188 5.66471 1 12.998 1C20.3314 1 22.998 5.45188 22.998 12.6316Z"
      fill="#FCEAE0"
      :style="{ fill: isActive ? backActiveColor : backDefaultColor }"
    />
    <path
      d="M24.7593 14.5002C24.3069 13.4471 23.6555 13.3547 22.9991 14.0001L20.999 17L21.999 19C24.421 18.1161 25.2117 15.553 24.7593 14.5002Z"
      fill="#FCEAE0"
      stroke="#DD767F"
      stroke-linecap="round"
      stroke-linejoin="round"
      :style="{
        fill: isActive ? backActiveColor : backDefaultColor,
        stroke: isActive ? activeColor : defaultColor,
      }"
    />
    <path
      d="M1.2392 14.4999C1.69166 13.4469 2.343 13.3545 2.99947 13.9999L4.99947 16.4999L3.99958 18.9998C1.57744 18.1159 0.786851 15.5528 1.2392 14.4999Z"
      fill="#FCEAE0"
      stroke="#DD767F"
      stroke-linecap="round"
      stroke-linejoin="round"
      :style="{
        fill: isActive ? backActiveColor : backDefaultColor,
        stroke: isActive ? activeColor : defaultColor,
      }"
    />
    <path
      d="M7 33C8.06667 31.56 8.33333 26.4 8.33333 24H17.6667C17.6667 26.4 17.9333 31.56 19 33"
      stroke="#DD767F"
      stroke-linecap="round"
      stroke-linejoin="round"
      :style="{ stroke: isActive ? activeColor : defaultColor }"
    />
    <path
      d="M22.998 12.6316C22.998 19.8113 18.5209 27 12.998 27C7.4752 27 2.99805 19.8113 2.99805 12.6316C2.99805 5.45188 6.49805 1 12.998 1C19.498 1 22.998 5.45188 22.998 12.6316Z"
      fill="#FCEAE0"
      stroke="#DD767F"
      stroke-linecap="round"
      stroke-linejoin="round"
      :style="{
        fill: isActive ? backActiveColor : backDefaultColor,
        stroke: isActive ? activeColor : defaultColor,
      }"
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
  backDefaultColor: {
    type: String,
    default: `var(--color-info-box)`,
  },
  backActiveColor: {
    type: String,
    default: `rgba(252, 234, 224, 1)`,
  },
  defaultColor: {
    type: String,
    default: `#b9b9b9`,
  },
  activeColor: {
    type: String,
    default: `var(--color-primary-text)`,
  },
});
</script>
